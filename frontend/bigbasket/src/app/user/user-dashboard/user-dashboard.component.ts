import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html'
})
export class UserDashboardComponent {

  constructor(private auth: AuthService,private router: Router) {}

  goToProducts() {
    this.router.navigate(['/user/products']);
  }

  goToCart() {
    this.router.navigate(['/user/cart']);
  }

  goToOrders() {
    this.router.navigate(['/user/orders']);
  }

 logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('role');
  this.router.navigate(['/login']);
}

}