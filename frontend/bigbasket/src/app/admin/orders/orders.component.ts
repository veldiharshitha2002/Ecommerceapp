import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../services/order.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-admin-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.css']
})
export class OrdersComponent implements OnInit {

  orders: any[] = [];
  pagedOrders: any[] = [];

  currentPage = 1;
  itemsPerPage = 10;

  constructor(
    private orderService: OrderService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit() {
    this.loadOrders();
  }

  // ✅ LOAD ORDERS
  loadOrders() {
    this.orderService.getOrders().subscribe({
      next: (data: any[]) => {
        this.orders = data;
        this.updatePagination();
      },
      error: () => {
        this.toastr.error("Failed to load orders ❌");
      }
    });
  }

  // ✅ PAGINATION
  updatePagination() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    this.pagedOrders = this.orders.slice(start, end);
  }

  nextPage() {
    if (this.currentPage * this.itemsPerPage < this.orders.length) {
      this.currentPage++;
      this.updatePagination();
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePagination();
    }
  }

  // ✅ UPDATE STATUS
  updateStatus(id: number, status: string) {

    if (!confirm(`Are you sure to ${status} this order?`)) return;

    this.orderService.updateStatus(id, status).subscribe({
      next: () => {
        this.toastr.success(`Order ${status} ✅`);
        this.loadOrders();
      },
      error: () => {
        this.toastr.error("Update failed ❌");
      }
    });
  }

  // ✅ BACK BUTTON
  goToAdminDashboard() {
    this.router.navigate(['/admin']);
  }
}