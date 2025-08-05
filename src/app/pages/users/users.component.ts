import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { inject } from '@angular/core';
import { AsyncPipe, CommonModule } from '@angular/common';

@Component({
  selector: 'app-users',
  standalone : true,
  imports: [CommonModule,AsyncPipe],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent {
authService = inject(AuthService);
user$ = this.authService.getAll();
}
