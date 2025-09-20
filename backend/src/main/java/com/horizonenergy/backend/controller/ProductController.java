package com.horizonenergy.backend.controller;

import com.horizonenergy.backend.model.Product;
import com.horizonenergy.backend.model.ProductType;
import com.horizonenergy.backend.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "*")
public class ProductController {

    @Autowired
    private ProductService productService;

    @GetMapping
    public ResponseEntity<List<Product>> getAllProducts() {
        List<Product> products = productService.getAllActiveProducts();
        return ResponseEntity.ok(products);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable Long id) {
        Optional<Product> product = productService.getProductById(id);
        return product.map(ResponseEntity::ok)
                     .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/type/{productType}")
    public ResponseEntity<List<Product>> getProductsByType(@PathVariable ProductType productType) {
        List<Product> products = productService.getProductsByType(productType);
        return ResponseEntity.ok(products);
    }

    @GetMapping("/tag/{tag}")
    public ResponseEntity<List<Product>> getProductsByTag(@PathVariable String tag) {
        List<Product> products = productService.getProductsByTag(tag);
        return ResponseEntity.ok(products);
    }

    @GetMapping("/available/purchase")
    public ResponseEntity<List<Product>> getAvailableForPurchase() {
        List<Product> products = productService.getAvailableForPurchase();
        return ResponseEntity.ok(products);
    }

    @GetMapping("/available/reservation")
    public ResponseEntity<List<Product>> getAvailableForReservation() {
        List<Product> products = productService.getAvailableForReservation();
        return ResponseEntity.ok(products);
    }

    @GetMapping("/{id}/available/purchase")
    public ResponseEntity<Boolean> isAvailableForPurchase(@PathVariable Long id) {
        boolean available = productService.isProductAvailableForPurchase(id);
        return ResponseEntity.ok(available);
    }

    @GetMapping("/{id}/available/reservation")
    public ResponseEntity<Boolean> isAvailableForReservation(@PathVariable Long id) {
        boolean available = productService.isProductAvailableForReservation(id);
        return ResponseEntity.ok(available);
    }

    // Admin endpoints for product management
    @PostMapping
    public ResponseEntity<Product> createProduct(@RequestBody Product product) {
        Product savedProduct = productService.saveProduct(product);
        return ResponseEntity.ok(savedProduct);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Product> updateProduct(@PathVariable Long id, @RequestBody Product product) {
        Optional<Product> existingProduct = productService.getProductById(id);
        if (existingProduct.isPresent()) {
            product.setId(id);
            Product updatedProduct = productService.saveProduct(product);
            return ResponseEntity.ok(updatedProduct);
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {
        Optional<Product> product = productService.getProductById(id);
        if (product.isPresent()) {
            productService.deleteProduct(id);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
} 