package com.shopping.bigbasket.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.shopping.bigbasket.entity.Cart;
import com.shopping.bigbasket.entity.Order;
import com.shopping.bigbasket.entity.Product;
import com.shopping.bigbasket.entity.User;
import com.shopping.bigbasket.service.CartService;
import com.shopping.bigbasket.service.OrderService;
import com.shopping.bigbasket.service.ProductService;
import com.shopping.bigbasket.service.UserService;

@RestController
@RequestMapping("/api/user")
@CrossOrigin("*")
public class UserController {

	@Autowired
	ProductService productService;
	@Autowired
	CartService cartService;
	@Autowired
	OrderService orderService;

	@Autowired
	private UserService userService;

	@GetMapping("/products")
	public List<Product> getProducts() {
		return productService.getAll();
	}

	@PostMapping("/cart")
	public Cart addCart(@RequestBody Cart c) {
		return cartService.add(c);
	}

	@GetMapping("/cart/{userId}")
	public List<Cart> getCart(@PathVariable Long userId) {
		List<Cart> cartList = cartService.getCart(userId);

		for (Cart c : cartList) {
			if (c.getProductId() != null) { // ✅ SAFETY CHECK
				Product p = productService.getById(c.getProductId());
				c.setProduct(p);
			}
		}

		return cartList;
	}

	@DeleteMapping("/cart/{id}")
	public void deleteCart(@PathVariable Long id) {
		cartService.delete(id);
	}

//	@PostMapping("/order")
//	public Order placeOrder(@RequestParam Long userId) {
//
//	    List<Cart> cartList = cartService.getCart(userId);
//
//	    double total = 0;
//
//	    for (Cart c : cartList) {
//	        Product p = productService.getById(c.getProductId());
//	        total += p.getPrice() * c.getQuantity();
//	    }
//
//	    Order order = new Order();
//
//	    // ✅ FIX START
//	    User user = userService.getById(userId); // OR use userRepository
//	    order.setUser(user);
//	    // ✅ FIX END
//
//	    order.setTotalAmount(total);
//	    order.setStatus("ORDERED");
//
//	    Order saved = orderService.place(order);
//
//	    // clear cart
//	    for (Cart c : cartList) {
//	        cartService.delete(c.getId());
//	    }
//
//	    return saved;
//	}

	@PutMapping("/update/{id}")
	public ResponseEntity<Cart> updateQuantity(@PathVariable Long id, @RequestParam int quantity) {
		Cart updatedCart = cartService.updateQuantity(id, quantity);
		return ResponseEntity.ok(updatedCart);
	}

	@PostMapping("/orders")
	public Order placeOrder(@RequestBody Order order) {
		return orderService.place(order);
	}
		
	@GetMapping("/orders/{userId}")
	public List<Order> getOrders(@PathVariable Long userId) {
	    return orderService.getOrdersByUser(userId);
	}
}
