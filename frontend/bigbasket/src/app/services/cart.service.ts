import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private baseUrl = "http://localhost:8085/api/user";

  constructor(private http: HttpClient) {}

  addToCart(data: any) {
    return this.http.post(`${this.baseUrl}/cart`, data);
  }

  getCart(userId: any) {
    return this.http.get<any[]>(`${this.baseUrl}/cart/${userId}`);
  }

  deleteItem(id: number) {
    return this.http.delete(`${this.baseUrl}/cart/${id}`);
  }

  placeOrder(data: any) {
  const token = localStorage.getItem('token');

  return this.http.post(`${this.baseUrl}/orders`, data, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
}

  // ✅ FIXED URL
  updateCart(cartId: number, quantity: number) {
    return this.http.put(`${this.baseUrl}/update/${cartId}?quantity=${quantity}`, {});
  }
}