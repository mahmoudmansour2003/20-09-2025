package com.horizonenergy.backend.model;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByActiveTrue();
    List<Product> findByProductType(ProductType productType);
    List<Product> findByTag(String tag);
    List<Product> findByAvailableForPurchaseTrue();
    List<Product> findByAvailableForReservationTrue();
    
    // Admin dashboard methods
    long countByStockQuantityLessThan(int quantity);
}