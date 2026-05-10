import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  email = '';
  password = '';


  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  login() {
  const user = {
    email: this.email,
    password: this.password
  };

  this.auth.login(user).subscribe({
    next: (res: any) => {

      const token = res.token;
      const role = res.role;
      const userId = res.userId;

      console.log("TOKEN:", token);

      localStorage.setItem("token", token);
      localStorage.setItem("role", role);
      localStorage.setItem("userId", userId);

      alert("Login Successful");

      if (role === 'ADMIN') {
        this.router.navigate(['/admin']);
      } else {
        this.router.navigate(['/user/products']);
      }
    },
    error: () => {
      alert("Invalid Email or Password");
    }
  });
}
}