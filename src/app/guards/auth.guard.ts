import { CanActivateFn, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const matSnackBar = inject(MatSnackBar);

  if(inject(AuthService).isLoggedIn()){
    return true;
  }

  matSnackBar.open('You must be logged in to view to view this page', 'Ok',{
    duration: 3000
  })
  inject(Router).navigate(['/login']);
  return false;
};
