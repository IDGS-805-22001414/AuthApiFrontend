import { Component } from '@angular/core';
import { ResetPasswordRequest } from '../../interfaces/reset-password-request';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [FormsModule,MatIconModule,CommonModule,MatSnackBarModule],
  templateUrl: './reset-password.component.html',
  styleUrl: './reset-password.component.css'
})
export class ResetPasswordComponent implements OnInit {
  resetPassword={} as ResetPasswordRequest;
  authService = inject (AuthService);
  router = inject (Router);
  route = inject(ActivatedRoute)
  matSnackBar = inject(MatSnackBar);

  ngOnInit(): void {
      this.route.queryParams.subscribe(params => {
        this.resetPassword.email = params["email"];
        this.resetPassword.token = params["token"];
      });
  }


  resetPasswordHandle(){
    this.authService.resetPassword(this.resetPassword).subscribe({
      next:Response=>{
        this.matSnackBar.open(Response.message, 'Close', {
          duration: 5000
        });
        this.router.navigate(['/login']);
      },
      error:(error:HttpErrorResponse)=>{
        this.matSnackBar.open(error.error.message, 'Close', {
          duration: 5000
        });
      }
    })
  }

}
