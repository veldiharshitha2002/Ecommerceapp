package com.shopping.bigbasket.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.shopping.bigbasket.dto.OrderResponse;
import com.shopping.bigbasket.entity.Order;
import com.shopping.bigbasket.entity.User;
import com.shopping.bigbasket.repository.OrderRepository;
import com.shopping.bigbasket.repository.UserRepository;

@Service
public class OrderService {

	@Autowired
	private OrderRepository repo;

	@Autowired
	private UserRepository userRepository;
	
	@Autowired
	private EmailService emailService;
	

	public Order place(Order o) {

	    // ✅ safety check
	    if (o.getUser() == null || o.getUser().getId() == null) {
	        throw new RuntimeException("User ID is required");
	    }

	    User user = userRepository.findById(o.getUser().getId())
	            .orElseThrow(() -> new RuntimeException("User not found"));

	    o.setUser(user);
	    o.setStatus("PENDING");

	    Order savedOrder = repo.save(o);

	    // ✅ SEND EMAIL
	    emailService.sendEmail(
	        user.getEmail(),
	        "Order Placed Successfully",
	        "Hi " + user.getName() +
	        ",\n\nYour order has been placed successfully.\nOrder ID: " + savedOrder.getId()
	    );

	    return savedOrder;
	}

	   

	public List<OrderResponse> getAllOrderDetails() {

	    List<Order> orders = repo.findAll();
	    List<OrderResponse> list = new ArrayList<>();

	    for (Order o : orders) {

	        OrderResponse res = new OrderResponse();

	        // ✅ FIXED
	        User user = o.getUser();

	        res.setOrderId(o.getId());
	        res.setUserName(user != null ? user.getName() : "Unknown");
	        res.setTotalAmount(o.getTotalAmount());
	        res.setStatus(o.getStatus());

	        list.add(res);
	    }

	    return list;
	}
	
	
	
	public Order updateStatus(Long id, String status) {

	    Order order = repo.findById(id)
	            .orElseThrow(() -> new RuntimeException("Order not found"));

	    order.setStatus(status);

	    Order updated = repo.save(order);

	    User user = order.getUser();

	    // ✅ SEND EMAIL
	    emailService.sendEmail(
	        user.getEmail(),
	        "Order Status Updated",
	        "Hi " + user.getName() +
	        ",\n\nYour order (ID: " + order.getId() + ") is now: " + status
	    );

	    return updated;
	}
	
	public List<Order> getOrdersByUser(Long userId) {

	    User user = userRepository.findById(userId)
	            .orElseThrow(() -> new RuntimeException("User not found"));

	    return repo.findByUser(user);
	}
}
