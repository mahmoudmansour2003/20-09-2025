package com.horizonenergy.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "quotes")
@Data
public class Quote {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Contact Information
    private String firstName;
    private String lastName;
    private String phoneNumber;
    private String email;
    private String postcode;
    private String houseNumber;
    private String placeName;

    // Project Details
    private String businessOrPrivate;
    private String wallOrPost;
    private String dynamicLoadBalancing;
    private String crawlSpace;
    private String numberOfCars;
    private String distanceToMeter;
    private String meterBoxAppearance;
    private String hasWifi;
    private String remarks;

    // Quote Status
    private String status = "PENDING"; // PENDING, PROCESSING, COMPLETED, CANCELLED
    private String estimatedPrice;
    private String notes;

    // Timestamps
    private LocalDateTime createdAt = LocalDateTime.now();
    private LocalDateTime updatedAt = LocalDateTime.now();

    // Explicit getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }

    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }

    public String getPhoneNumber() { return phoneNumber; }
    public void setPhoneNumber(String phoneNumber) { this.phoneNumber = phoneNumber; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPostcode() { return postcode; }
    public void setPostcode(String postcode) { this.postcode = postcode; }

    public String getHouseNumber() { return houseNumber; }
    public void setHouseNumber(String houseNumber) { this.houseNumber = houseNumber; }

    public String getPlaceName() { return placeName; }
    public void setPlaceName(String placeName) { this.placeName = placeName; }

    public String getBusinessOrPrivate() { return businessOrPrivate; }
    public void setBusinessOrPrivate(String businessOrPrivate) { this.businessOrPrivate = businessOrPrivate; }

    public String getWallOrPost() { return wallOrPost; }
    public void setWallOrPost(String wallOrPost) { this.wallOrPost = wallOrPost; }

    public String getDynamicLoadBalancing() { return dynamicLoadBalancing; }
    public void setDynamicLoadBalancing(String dynamicLoadBalancing) { this.dynamicLoadBalancing = dynamicLoadBalancing; }

    public String getCrawlSpace() { return crawlSpace; }
    public void setCrawlSpace(String crawlSpace) { this.crawlSpace = crawlSpace; }

    public String getNumberOfCars() { return numberOfCars; }
    public void setNumberOfCars(String numberOfCars) { this.numberOfCars = numberOfCars; }

    public String getDistanceToMeter() { return distanceToMeter; }
    public void setDistanceToMeter(String distanceToMeter) { this.distanceToMeter = distanceToMeter; }

    public String getMeterBoxAppearance() { return meterBoxAppearance; }
    public void setMeterBoxAppearance(String meterBoxAppearance) { this.meterBoxAppearance = meterBoxAppearance; }

    public String getHasWifi() { return hasWifi; }
    public void setHasWifi(String hasWifi) { this.hasWifi = hasWifi; }

    public String getRemarks() { return remarks; }
    public void setRemarks(String remarks) { this.remarks = remarks; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getEstimatedPrice() { return estimatedPrice; }
    public void setEstimatedPrice(String estimatedPrice) { this.estimatedPrice = estimatedPrice; }

    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
} 