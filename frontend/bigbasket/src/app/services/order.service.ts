import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private baseUrl = "http://localhost:8085/api/admin";

  constructor(private http: HttpClient) {}

  getOrders() {
    const token = localStorage.getItem('token');

    return this.http.get<any[]>(`${this.baseUrl}/orders`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  updateStatus(id: number, status: string) {
    return this.http.put(
      `${this.baseUrl}/order-status/${id}?status=${status}`,
      {}
    );
  }
}