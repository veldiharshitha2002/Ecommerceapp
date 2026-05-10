import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';


@Component({
  selector: 'app-register',
  imports: [CommonModule, FormsModule,RouterModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

 name = '';
  email = '';
  password = '';
  role = '';
  message = '';     
  errorMsg = ''; 

  constructor(private auth: AuthService) {}

  register() {
    this.auth.register({
    name: this.name,
    email: this.email,
    password: this.password,
    role: this.role
  }).subscribe((res: any) => {

    console.log("Response:", res);  // 👈 ADD THIS

    alert(res.message);
    window.location.href = '/login';

  }, err => {
    console.log("Error:", err);   // 👈 ADD THIS
    alert("Registration Failed");
  });
}
}
