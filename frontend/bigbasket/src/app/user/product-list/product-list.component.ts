import { Component } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';


@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-list.component.html',
 styleUrls: ['./product-list.component.css']
})
export class ProductListComponent {

  products: any[] = [];

  constructor(
    private auth: AuthService,
    private productService: ProductService,
    private cartService: CartService,
    private router: Router
  ) {}

 ngOnInit() {
  this.productService.getAllProducts().subscribe((res: any[]) => {
  this.products = res;
});
 }

addToCart(product: any) {

  const userId = localStorage.getItem("userId");

  const cart = {
     userId: Number(userId),      // ✅ FIX
    productId: product.id,   
    quantity: 1
  };

  this.cartService.addToCart(cart).subscribe({
    next: () => alert("Added to cart"),
    error: (err: any) => console.error(err)
  });
}

goToCart() {
  this.router.navigate(['/user/cart']);
}

goToOrders() {
  this.router.navigate(['/user/orders']);
}
logout() {
  this.auth.logout();
  this.router.navigate(['/login']);
}
}