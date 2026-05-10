import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.css']
})
export class OrdersComponent implements OnInit {

  orders: any[] = [];
  userId: number = 0;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
  this.userId = Number(localStorage.getItem("userId"));
  const token = localStorage.getItem("token"); // ✅ IMPORTANT

  console.log("User ID:", this.userId);

  this.http.get<any[]>(
    `http://localhost:8085/api/user/orders/${this.userId}`,
    {
      headers: {
        Authorization: `Bearer ${token}` // ✅ REQUIRED
      }
    }
  ).subscribe({
    next: (res) => {
      console.log("Orders:", res);
      this.orders = res;
    },
    error: (err) => {
      console.error("Error fetching orders:", err);
    }
  });
}
}