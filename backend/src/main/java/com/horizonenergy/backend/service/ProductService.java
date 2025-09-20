package com.horizonenergy.backend.service;

import com.horizonenergy.backend.model.Product;
import com.horizonenergy.backend.model.ProductRepository;
import com.horizonenergy.backend.model.ProductType;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class ProductService {
    
    @Autowired
    private ProductRepository productRepository;

    public List<Product> getAllActiveProducts() {
        return productRepository.findByActiveTrue();
    }

    public List<Product> getProductsByType(ProductType productType) {
        return productRepository.findByProductType(productType);
    }

    public List<Product> getProductsByTag(String tag) {
        return productRepository.findByTag(tag);
    }

    public List<Product> getAvailableForPurchase() {
        return productRepository.findByAvailableForPurchaseTrue();
    }

    public List<Product> getAvailableForReservation() {
        return productRepository.findByAvailableForReservationTrue();
    }

    public Optional<Product> getProductById(Long id) {
        return productRepository.findById(id);
    }

    public Product createProduct(Product product) {
        return productRepository.save(product);
    }

    public Product saveProduct(Product product) {
        return productRepository.save(product);
    }

    public Product updateProduct(Long id, Product product) {
        if (productRepository.existsById(id)) {
            product.setId(id);
            return productRepository.save(product);
        }
        throw new RuntimeException("Product not found with id: " + id);
    }

    public void deleteProduct(Long id) {
        productRepository.deleteById(id);
    }

    public boolean isProductAvailableForPurchase(Long productId) {
        Optional<Product> product = productRepository.findById(productId);
        return product.isPresent() && 
               product.get().isActive() && 
               product.get().isAvailableForPurchase();
    }

    public boolean isProductAvailableForReservation(Long productId) {
        Optional<Product> product = productRepository.findById(productId);
        return product.isPresent() && 
               product.get().isActive() && 
               product.get().isAvailableForReservation();
    }

    // Admin dashboard methods
    public long getTotalProductCount() {
        return productRepository.count();
    }

    public long getLowStockProductCount() {
        return productRepository.countByStockQuantityLessThan(10);
    }

    public List<String> getTopSellingProducts() {
        // This would need to be implemented based on order data
        // For now, return a simple list
        return List.of("SmartPlug", "FastPlug", "Mobile Charger");
    }
}