package com.horizonenergy.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;

@Entity
@Table(name = "products")
@Data
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal price;

    @Column(nullable = false)
    private String image;

    @Enumerated(EnumType.STRING)
    private ProductType productType;

    @Column(nullable = false)
    private String tag; // HOME, BUSINESS, MOBILE, ACCESSORY

    @Column(nullable = false)
    private String path; // URL path for the product

    @Column(nullable = false)
    private boolean active = true;

    @Column(nullable = false)
    private Integer stockQuantity = 0;

    @Column(nullable = false)
    private boolean availableForPurchase = true;

    @Column(nullable = false)
    private boolean availableForReservation = true;

    // Shipping options
    @Column(nullable = false)
    private boolean standardShipping = true;

    @Column(nullable = false)
    private boolean expressShipping = true;

    @Column(precision = 10, scale = 2)
    private BigDecimal standardShippingCost = BigDecimal.ZERO;

    @Column(precision = 10, scale = 2)
    private BigDecimal expressShippingCost = BigDecimal.ZERO;

    // Features as JSON string
    @Column(columnDefinition = "TEXT")
    private String features;

    // Explicit getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public BigDecimal getPrice() { return price; }
    public void setPrice(BigDecimal price) { this.price = price; }

    public String getImage() { return image; }
    public void setImage(String image) { this.image = image; }

    public ProductType getProductType() { return productType; }
    public void setProductType(ProductType productType) { this.productType = productType; }

    public String getTag() { return tag; }
    public void setTag(String tag) { this.tag = tag; }

    public String getPath() { return path; }
    public void setPath(String path) { this.path = path; }

    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }

    public Integer getStockQuantity() { return stockQuantity; }
    public void setStockQuantity(Integer stockQuantity) { this.stockQuantity = stockQuantity; }

    public boolean isAvailableForPurchase() { return availableForPurchase; }
    public void setAvailableForPurchase(boolean availableForPurchase) { this.availableForPurchase = availableForPurchase; }

    public boolean isAvailableForReservation() { return availableForReservation; }
    public void setAvailableForReservation(boolean availableForReservation) { this.availableForReservation = availableForReservation; }

    public boolean isStandardShipping() { return standardShipping; }
    public void setStandardShipping(boolean standardShipping) { this.standardShipping = standardShipping; }

    public boolean isExpressShipping() { return expressShipping; }
    public void setExpressShipping(boolean expressShipping) { this.expressShipping = expressShipping; }

    public BigDecimal getStandardShippingCost() { return standardShippingCost; }
    public void setStandardShippingCost(BigDecimal standardShippingCost) { this.standardShippingCost = standardShippingCost; }

    public BigDecimal getExpressShippingCost() { return expressShippingCost; }
    public void setExpressShippingCost(BigDecimal expressShippingCost) { this.expressShippingCost = expressShippingCost; }

    public String getFeatures() { return features; }
    public void setFeatures(String features) { this.features = features; }
} 