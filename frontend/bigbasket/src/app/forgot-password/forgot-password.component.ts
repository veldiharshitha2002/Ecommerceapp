import { Component } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr'; // ✅ ADD THIS

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent {

  constructor(private http: HttpClient,
              private toastr: ToastrService) {} // ✅ ADD

  email: string = '';
  otp: string = '';
  newPassword: string = '';
  step: number = 1;

  // ✅ SEND OTP
  sendOtp() {
    this.http.post(
      `http://localhost:8085/api/auth/forgot-password?email=${this.email}`,
      {},
      { responseType: 'text' }
    ).subscribe({
      next: (res) => {
        this.toastr.success(res, 'Success ✅'); // ✅ TOAST
        this.step = 2;
      },
      error: (err) => {
        console.log(err);
        this.toastr.error("Error sending OTP ❌", 'Error');
      }
    });
  }

  // ✅ VERIFY OTP
  verifyOtp() {
    this.http.post(
      `http://localhost:8085/api/auth/verify-otp?email=${this.email}&otp=${this.otp}`,
      {},
      { responseType: 'text' }
    ).subscribe({
      next: (res) => {
        this.toastr.success(res, 'Verified ✅');
        this.step = 3;
      },
      error: (err) => {
        console.log(err);
        this.toastr.error("Invalid OTP ❌", 'Error');
      }
    });
  }

  // ✅ RESET PASSWORD
  resetPassword() {
    this.http.post(
      `http://localhost:8085/api/auth/reset-password?email=${this.email}&newPassword=${this.newPassword}`,
      {},
      { responseType: 'text' }
    ).subscribe({
      next: (res) => {
        this.toastr.success(res, 'Done ✅');
        this.step = 1;
      },
      error: (err) => {
        console.log(err);
        this.toastr.error("Error resetting password ❌", 'Error');
      }
    });
  }
}