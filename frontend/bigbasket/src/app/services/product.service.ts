import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

 

  private adminUrl = 'http://localhost:8085/api/admin';

  constructor(private http: HttpClient) {}

  getTokenHeaders() {
    const token = localStorage.getItem('token');
    return {
      Authorization: `Bearer ${token}`
    };
  }

  // ✅ ADD PRODUCT
  addProduct(data: FormData) {
  return this.http.post(
    'http://localhost:8085/api/admin/product',
    data,
    { responseType: 'text' }   // ✅ IMPORTANT
  );
}

  // ✅ GET PRODUCTS
  getAllProductsAdmin() {
    return this.http.get<any[]>(
      `${this.adminUrl}/products`,
      { headers: this.getTokenHeaders() }
    );
  }

  // ✅ DELETE
  deleteProduct(id: number) {
    return this.http.delete(
      `${this.adminUrl}/product/${id}`,
      { headers: this.getTokenHeaders() }
    );
  }

  // ✅ UPDATE
  updateProductWithImage(id: number, formData: FormData) {
    return this.http.put(
      `${this.adminUrl}/product-with-image/${id}`,
      formData,
      { headers: this.getTokenHeaders() }
    );
  }

  // USER
  getAllProducts() {
    return this.http.get<any[]>(
      "http://localhost:8085/api/user/products"
    );
  }
}

  

  
  