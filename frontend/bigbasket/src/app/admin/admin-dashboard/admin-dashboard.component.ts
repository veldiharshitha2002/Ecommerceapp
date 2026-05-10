
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent {

  constructor(private auth: AuthService,private router: Router) {}

  go(path: string) {
    this.router.navigate([`/admin/${path}`]);
  }
  logout() {
  this.auth.logout();
  localStorage.clear();
  
  this.router.navigate(['/login']); // redirect to login page
}
}