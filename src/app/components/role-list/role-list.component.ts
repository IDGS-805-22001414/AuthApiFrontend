import { CommonModule } from '@angular/common';
import { Component, Input, Output } from '@angular/core';
import { Role } from '../../interfaces/role';
//import { f } from "../../../../node_modules/@angular/material/icon-module.d-COXCrhrh";
import { MatIconModule } from '@angular/material/icon';
import { EventEmitter } from '@angular/core';

@Component({
  selector: 'app-role-list',
  standalone: true,
  imports: [MatIconModule,CommonModule],
  templateUrl: './role-list.component.html',
  styleUrl: './role-list.component.css'
})
export class RoleListComponent {
@Input({required:true}) roles!:Role[] | null;
@Output() deleteRole:EventEmitter<string> = new EventEmitter<string>();

delete(id:string){
  this.deleteRole.emit(id);
}
}
