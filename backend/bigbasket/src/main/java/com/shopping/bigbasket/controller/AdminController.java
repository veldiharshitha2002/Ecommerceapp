package com.shopping.bigbasket.controller;

import java.io.File;
import java.io.IOException;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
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
import org.springframework.web.multipart.MultipartFile;

import com.shopping.bigbasket.dto.OrderResponse;
import com.shopping.bigbasket.entity.Order;
import com.shopping.bigbasket.entity.Product;
import com.shopping.bigbasket.entity.User;
import com.shopping.bigbasket.repository.ProductRepository;
import com.shopping.bigbasket.service.OrderService;
import com.shopping.bigbasket.service.ProductService;
import com.shopping.bigbasket.service.UserService;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin("*")
public class AdminController {

	@Autowired
	ProductService productService;
	@Autowired
	UserService userService;
	@Autowired
	OrderService orderService;
	
	@Autowired
	private ProductRepository repo;


	
	@PostMapping("/product")
	public ResponseEntity<?> addProduct(
	        @RequestParam String name,
	        @RequestParam String description,
	        @RequestParam double price,
	        @RequestParam String category,
	        @RequestParam("file") MultipartFile file
	) {

	    try {

	        // 🔥 STEP 1: CREATE UPLOAD FOLDER (AUTO)
	        String uploadDir = System.getProperty("user.dir") + "/uploads/";
	        File dir = new File(uploadDir);

	        if (!dir.exists()) {
	            dir.mkdirs(); // ✅ create folder if not exists
	        }

	        // 🔥 STEP 2: GENERATE UNIQUE FILE NAME
	        String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();

	        // 🔥 STEP 3: SAVE FILE
	        String filePath = uploadDir + fileName;
	        file.transferTo(new File(filePath));

	        // 🔥 STEP 4: SAVE PRODUCT IN DB
	        Product product = new Product();
	        product.setName(name);
	        product.setDescription(description);
	        product.setPrice(price);
	        product.setCategory(category);

	        // ✅ Save image path (IMPORTANT)
	        product.setImageUrl("/uploads/" + fileName);

	        repo.save(product);

	        return ResponseEntity.ok("Product added successfully");

	    } catch (Exception e) {
	        e.printStackTrace();
	        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
	                .body("Error: " + e.getMessage());
	    }
	}
	
	
	@PutMapping("/product-with-image/{id}")
	public Product updateProductWithImage(
	        @PathVariable Long id,
	        @RequestParam("name") String name,
	        @RequestParam("description") String description,
	        @RequestParam("price") double price,
	        @RequestParam("category") String category,
	        @RequestParam(value = "file", required = false) MultipartFile file,
	        @RequestParam(value = "fileName", required = false) String fileName) throws IOException {

	    Product existing = productService.getById(id);

	    String finalFileName = existing.getImageUrl();

	    if (file != null) {
	        String newFileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();

	        String uploadDir = System.getProperty("user.dir") + "/uploads/";
	        File folder = new File(uploadDir);
	        if (!folder.exists()) folder.mkdirs();

	        file.transferTo(new File(uploadDir + newFileName));

	        finalFileName = newFileName;
	    }

	    existing.setName(name);
	    existing.setDescription(description);
	    existing.setPrice(price);
	    existing.setCategory(category);
	    existing.setImageUrl(finalFileName);

	    return productService.save(existing);
	}

	@GetMapping("/products")
	public List<Product> getProducts() {
		return productService.getAll();
	}

	@PutMapping("/product/{id}")
	public Product update(@PathVariable Long id, @RequestBody Product p) {
		return productService.update(id, p);
	}

	@DeleteMapping("/product/{id}")
	public void delete(@PathVariable Long id) {
		productService.delete(id);
	}

	@GetMapping("/users")
	public List<User> getUsers() {
		return userService.getAllUsers();
	}

	@PutMapping("/users/{id}")
	public User updateUser(@PathVariable Long id, @RequestBody User u) {
		return userService.updateUser(id, u);
	}

	@DeleteMapping("/users/{id}")
	public void deleteUser(@PathVariable Long id) {
		userService.deleteUser(id);
	}

	@GetMapping("/orders")
	public List<OrderResponse> getOrders() {
		return orderService.getAllOrderDetails();
	}
	
	@PutMapping("/order-status/{id}")
	public Order updateOrderStatus(
	        @PathVariable Long id,
	        @RequestParam String status) {

	    return orderService.updateStatus(id, status);
	}
}