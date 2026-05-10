package com.shopping.bigbasket.service;


import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.shopping.bigbasket.entity.User;
import com.shopping.bigbasket.repository.UserRepository;

@Service
public class UserService {
	
	@Autowired
	private EmailService emailService;

    @Autowired
    private UserRepository repo;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // ✅ REGISTER (PASSWORD ENCODED)
    public String register(User user) {

        if (repo.findByEmail(user.getEmail()) != null) {
            return "Email already exists";
        }

        // 🔐 encrypt password
        user.setPassword(passwordEncoder.encode(user.getPassword()));

        // ✅ FIX HERE
        User savedUser = repo.save(user);

        // ✅ SEND EMAIL
        emailService.sendEmail(
            savedUser.getEmail(),
            "Welcome to BigBasket",
            "Hi " + savedUser.getName() + ",\n\nYour account has been created successfully!"
        );

        return "Registered Successfully";
    }

    // (Optional - not needed now)
    public User login(String email, String password) {
        User user = repo.findByEmail(email);
        if (user != null && passwordEncoder.matches(password, user.getPassword())) {
            return user;
        }
        return null;
    }

    public List<User> getAllUsers() {
        return repo.findAll();
    }

    public User updateUser(Long id, User u) {
        User user = repo.findById(id).orElse(null);
        if (user != null) {
            user.setName(u.getName());
            user.setEmail(u.getEmail());
            user.setRole(u.getRole());
            return repo.save(user);
        }
        return null;
    }

    public void deleteUser(Long id) {
        repo.deleteById(id);
    }
    
    public User getById(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
    
   

}