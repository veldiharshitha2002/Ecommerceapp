package com.shopping.bigbasket.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.shopping.bigbasket.entity.Product;
import com.shopping.bigbasket.repository.ProductRepository;

@Service
public class ProductService {

	@Autowired
	private ProductRepository repo;

	public Product add(Product p) {
		return repo.save(p);
	}

	public List<Product> getAll() {
		return repo.findAll();
	}

	public Product save(Product p) {
	    return repo.save(p);
	}
	
	
	public Product update(Long id, Product p) {
		Product prod = repo.findById(id).orElse(null);
		if (prod != null) {
			prod.setName(p.getName());
			prod.setDescription(p.getDescription());
			prod.setPrice(p.getPrice());
			prod.setCategory(p.getCategory());
			prod.setImageUrl(p.getImageUrl());
			return repo.save(prod);
		}
		return null;
	}

	public void delete(Long id) {
		repo.deleteById(id);
	}
	
	public Product getById(Long id) {
	    return repo.findById(id).orElse(null);
	}
}