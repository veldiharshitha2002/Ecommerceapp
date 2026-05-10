package com.shopping.bigbasket.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.shopping.bigbasket.entity.Cart;
import com.shopping.bigbasket.repository.CartRepository;

@Service
public class CartService {

    @Autowired
    private CartRepository cartRepository;

    public Cart add(Cart cart) {
        return cartRepository.save(cart);
    }

    public List<Cart> getCart(Long userId) {
        return cartRepository.findByUserId(userId);
    }

    public void delete(Long id) {
        cartRepository.deleteById(id);
    }
    
    public Cart updateQuantity(Long id, int quantity) {
        Cart cart = cartRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cart not found"));

        cart.setQuantity(quantity);
        return cartRepository.save(cart);
    }
}