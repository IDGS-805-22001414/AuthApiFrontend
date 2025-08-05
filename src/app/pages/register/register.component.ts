import { Component, inject } from '@angular/core';
import { AbstractControl, Form, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
//import { M } from "../../../../node_modules/@angular/material/form-field.d-CMA_QQ0R";
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { RouterLink } from '@angular/router';
import { FormBuilder,FormGroup, Validators} from '@angular/forms';
import { Router } from '@angular/router';
import { OnInit } from '@angular/core';
import { RoleService } from '../../services/role.service';
import { Role } from '../../interfaces/role';
import { Observable } from 'rxjs';
import { AsyncPipe, CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';
import { ValidationError } from '../../interfaces/validation-error';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule,AsyncPipe,MatInputModule,ReactiveFormsModule,RouterLink,MatIconModule, MatSelectModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent implements OnInit {
  RoleService = inject(RoleService);
  AuthService = inject(AuthService);
  roles$!: Observable<Role[]>;
  mathSnackBar = inject(MatSnackBar);
fb = inject(FormBuilder);
registerForm!:FormGroup;
router = inject(Router);
confirmPasswordHide:boolean = true;
passwordHide:boolean = true;
errors!:ValidationError[];

register() {
  this.AuthService.register(this.registerForm.value).subscribe({
    next: (response) => {
      console.log(response);
      this.mathSnackBar.open(response.message, 'Close', {
        duration: 5000,
        horizontalPosition: 'center',
      });
      this.router.navigate(['/login']);
    },
    error: (err:HttpErrorResponse)=>{
      if(err!.status ==400){
        this.errors = err!.error;
        this.mathSnackBar.open('Validations error', 'Close',{
          duration: 5000,
          horizontalPosition: 'center',
        });
      }
    },
    complete: () => console.log('Register Success'),
  });
}

ngOnInit(): void {
  this.registerForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
    fullName: ['', [Validators.required]],
    roles: ['', [Validators.required]],
    confirmPassword: ['', Validators.required]
  },
{
  validators: this.passwordMatchValidator
});
  this.roles$ = this.RoleService.getRoles();
}

private passwordMatchValidator(
  control: AbstractControl
): {[key: string]: boolean }| null {
  const password = control.get('password')?.value;
  const confirmPasword = control.get('confirmPassword')?.value;

  if(password != confirmPasword){
    return {passwordMismatch: true};
  }
  return null;
}
}