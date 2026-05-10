import { Component, OnInit } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.component.html'
})
export class CartComponent implements OnInit {

  cartItems: any[] = [];

  constructor(private cartService: CartService,private http: HttpClient) {}

  ngOnInit() {
    this.loadCart();
  }

  loadCart() {
   const userId = Number(localStorage.getItem("userId"));

    this.cartService.getCart(userId).subscribe({
      next: (res: any[]) => this.cartItems = res,
      error: (err: any) => console.error(err)
    });
  }

  deleteItem(id: number) {
    this.cartService.deleteItem(id).subscribe(() => {
      this.loadCart();
    });
  }

placeOrder() {

  const userId = Number(localStorage.getItem('userId'));
  const token = localStorage.getItem('token'); // ✅ GET TOKEN

  const order = {
    totalAmount: this.getTotalPrice(),
    user: {
      id: userId
    }
  };

  this.http.post(
    'http://localhost:8085/api/user/orders',
    order,
    {
      headers: {
        Authorization: `Bearer ${token}` // ✅ VERY IMPORTANT
      }
    }
  ).subscribe({
    next: () => {
      alert("Order placed successfully");
      this.loadCart();
    },
    error: (err) => {
      console.error(err);
      alert("Order failed");
    }
  });
}

  increaseQty(item: any) {
  item.quantity++;

  this.cartService.updateCart(item.id, item.quantity).subscribe(() => {
    console.log("Quantity increased");
  });
}

decreaseQty(item: any) {
  if (item.quantity > 1) {
    item.quantity--;

    this.cartService.updateCart(item.id, item.quantity).subscribe(() => {
      console.log("Quantity decreased");
    });
  }
}
getTotalPrice(): number {
  return this.cartItems.reduce((total: number, item: any) => {
    return total + (item.product.price * item.quantity);
  }, 0);
}
}