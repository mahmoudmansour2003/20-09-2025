package com.horizonenergy.backend.dto;

import lombok.Data;

@Data
public class ReservationRequest {
    private String firstName;
    private String lastName;
    private String email;
    private String phoneNumber;
    private String companyName;
    private String productName;
    private String productType;
    private String productVariant;
    private Double estimatedPrice;
    private String requestedDeliveryDate; // String format for easier JSON handling
    private String deliveryAddress;
    private String specialRequirements;
    private String notes;
}
