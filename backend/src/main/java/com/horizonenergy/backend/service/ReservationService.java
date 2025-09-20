package com.horizonenergy.backend.service;

import com.horizonenergy.backend.model.Reservation;
import com.horizonenergy.backend.model.ReservationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;
import java.time.LocalDateTime;

@Service
public class ReservationService {
    
    @Autowired
    private ReservationRepository reservationRepository;
    
    @Autowired
    private EmailService emailService;
    
    public Reservation createReservation(Reservation reservation) {
        Reservation savedReservation = reservationRepository.save(reservation);
        
        // Send email to customer
        sendCustomerEmail(savedReservation);
        
        // Send notification to admin
        sendAdminNotification(savedReservation);
        
        return savedReservation;
    }
    
    public List<Reservation> getAllReservations() {
        return reservationRepository.findAll();
    }
    
    public Optional<Reservation> getReservationById(Long id) {
        return reservationRepository.findById(id);
    }
    
    public Reservation updateReservation(Long id, Reservation reservation) {
        if (reservationRepository.existsById(id)) {
            reservation.setId(id);
            return reservationRepository.save(reservation);
        }
        throw new RuntimeException("Reservation not found with id: " + id);
    }
    
    public void deleteReservation(Long id) {
        reservationRepository.deleteById(id);
    }
    
    public List<Reservation> getReservationsByStatus(String status) {
        return reservationRepository.findByStatus(status);
    }
    
    public List<Reservation> getReservationsByProductType(String productType) {
        return reservationRepository.findByProductType(productType);
    }
    
    public List<Reservation> searchReservations(String searchTerm) {
        return reservationRepository.findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCase(searchTerm, searchTerm);
    }
    
    private void sendCustomerEmail(Reservation reservation) {
        try {
            String subject = "Reservation Confirmed - Horizop Energy";
            String body = String.format(
                "Dear %s %s,\n\n" +
                "Thank you for your reservation. We have received your request and will process it shortly.\n\n" +
                "Reservation Details:\n" +
                "- Name: %s %s\n" +
                "- Email: %s\n" +
                "- Phone: %s\n" +
                "- Company: %s\n" +
                "- Product: %s\n" +
                "- Product Type: %s\n" +
                "- Estimated Price: £%.2f\n" +
                "- Status: %s\n" +
                "- Requested Delivery Date: %s\n" +
                "- Delivery Address: %s\n" +
                "- Special Requirements: %s\n" +
                "- Notes: %s\n\n" +
                "We will contact you within 24-48 hours to confirm your reservation.\n\n" +
                "Best regards,\n" +
                "Horizop Energy Team",
                reservation.getFirstName(),
                reservation.getLastName(),
                reservation.getFirstName(),
                reservation.getLastName(),
                reservation.getEmail(),
                reservation.getPhoneNumber(),
                reservation.getCompanyName() != null ? reservation.getCompanyName() : "N/A",
                reservation.getProductName(),
                reservation.getProductType(),
                reservation.getEstimatedPrice(),
                reservation.getStatus() != null ? reservation.getStatus() : "PENDING",
                reservation.getRequestedDeliveryDate() != null ? reservation.getRequestedDeliveryDate().toString() : "TBD",
                reservation.getDeliveryAddress(),
                reservation.getSpecialRequirements() != null ? reservation.getSpecialRequirements() : "None",
                reservation.getNotes() != null ? reservation.getNotes() : "None"
            );
            
            emailService.sendEmail(reservation.getEmail(), subject, body);
        } catch (Exception e) {
            System.err.println("Failed to send customer email: " + e.getMessage());
        }
    }
    
    private void sendAdminNotification(Reservation reservation) {
        try {
            String subject = "New Reservation Request - Horizop Energy";
            String body = String.format(
                "A new reservation request has been received:\n\n" +
                "Customer Details:\n" +
                "- Name: %s %s\n" +
                "- Email: %s\n" +
                "- Phone: %s\n" +
                "- Company: %s\n" +
                "- Product: %s\n" +
                "- Product Type: %s\n" +
                "- Estimated Price: £%.2f\n" +
                "- Status: %s\n" +
                "- Requested Delivery Date: %s\n" +
                "- Delivery Address: %s\n" +
                "- Special Requirements: %s\n" +
                "- Notes: %s\n\n" +
                "Please review and respond to this reservation request.\n\n" +
                "Reservation ID: %d\n" +
                "Created: %s",
                reservation.getFirstName(),
                reservation.getLastName(),
                reservation.getEmail(),
                reservation.getPhoneNumber(),
                reservation.getCompanyName() != null ? reservation.getCompanyName() : "N/A",
                reservation.getProductName(),
                reservation.getProductType(),
                reservation.getEstimatedPrice(),
                reservation.getStatus() != null ? reservation.getStatus() : "PENDING",
                reservation.getRequestedDeliveryDate() != null ? reservation.getRequestedDeliveryDate().toString() : "TBD",
                reservation.getDeliveryAddress(),
                reservation.getSpecialRequirements() != null ? reservation.getSpecialRequirements() : "None",
                reservation.getNotes() != null ? reservation.getNotes() : "None",
                reservation.getId(),
                reservation.getCreatedAt() != null ? reservation.getCreatedAt().toString() : "N/A"
            );
            
            emailService.sendEmail("admin@horizopenergy.com", subject, body);
        } catch (Exception e) {
            System.err.println("Failed to send admin notification: " + e.getMessage());
        }
    }

    // Admin dashboard methods
    public long getTotalReservationCount() {
        return reservationRepository.count();
    }

    public long getPendingReservationCount() {
        return reservationRepository.countByStatus("PENDING");
    }
}