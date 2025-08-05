import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { MatSnackBar,MatSnackBarModule } from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';
import { MatIconModule} from '@angular/material/icon';


@Component({
  selector: 'app-forget-password',
  standalone: true,
  imports: [CommonModule,MatIconModule,FormsModule, MatSnackBarModule],
  templateUrl: './forget-password.component.html',
  styleUrl: './forget-password.component.css'
})
export class ForgetPasswordComponent {
email!:string;
authService = inject(AuthService);
mathSnackbar = inject(MatSnackBar);
showEmailSent = false;
isSubmitting = false;

forgetPassword(){
  this.isSubmitting = true;
  this.authService.forgotPassword(this.email).subscribe({
    next:(response)=>{
      if(response.isSuccess){
        this.mathSnackbar.open(response.message, 'Close', {
          duration: 5000
        })
        this.showEmailSent = true;
      }else{
        this.mathSnackbar.open(response.message, 'Close', {
          duration: 5000
        });
      }
      },
      error:(error:HttpErrorResponse)=>{
        this.mathSnackbar.open(error.message, 'Close', {
          duration: 5000
        });
      },
      complete:()=>{
        this.isSubmitting = false;
      }
    })
}
}
