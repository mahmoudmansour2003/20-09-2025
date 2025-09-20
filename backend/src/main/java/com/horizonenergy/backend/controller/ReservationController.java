package com.horizonenergy.backend.controller;

import com.horizonenergy.backend.model.Reservation;
import com.horizonenergy.backend.service.ReservationService;
import com.horizonenergy.backend.dto.ReservationRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/reservations")
@CrossOrigin(origins = "*")
public class ReservationController {

    @Autowired
    private ReservationService reservationService;

    @PostMapping
    public ResponseEntity<Reservation> createReservation(@RequestBody ReservationRequest request) {
        try {
            System.out.println("=== RESERVATION REQUEST DEBUG ===");
            System.out.println("Received reservation request: " + request);
            System.out.println("First Name: " + request.getFirstName());
            System.out.println("Last Name: " + request.getLastName());
            System.out.println("Email: " + request.getEmail());
            System.out.println("Product Name: " + request.getProductName());
            System.out.println("Estimated Price: " + request.getEstimatedPrice());
            System.out.println("Requested Delivery Date: " + request.getRequestedDeliveryDate());
            System.out.println("================================");
            
            // Convert request to Reservation entity
            Reservation reservation = new Reservation();
            reservation.setFirstName(request.getFirstName());
            reservation.setLastName(request.getLastName());
            reservation.setEmail(request.getEmail());
            reservation.setPhoneNumber(request.getPhoneNumber());
            reservation.setCompanyName(request.getCompanyName());
            reservation.setProductName(request.getProductName());
            reservation.setProductType(request.getProductType());
            reservation.setProductVariant(request.getProductVariant());
            reservation.setEstimatedPrice(request.getEstimatedPrice());
            reservation.setDeliveryAddress(request.getDeliveryAddress());
            reservation.setSpecialRequirements(request.getSpecialRequirements());
            reservation.setNotes(request.getNotes());
            
            // Convert string date to LocalDateTime
            if (request.getRequestedDeliveryDate() != null && !request.getRequestedDeliveryDate().isEmpty()) {
                try {
                    LocalDate date = LocalDate.parse(request.getRequestedDeliveryDate());
                    reservation.setRequestedDeliveryDate(date.atStartOfDay());
                } catch (Exception e) {
                    System.out.println("Error parsing date: " + e.getMessage());
                    // Set to null if parsing fails
                    reservation.setRequestedDeliveryDate(null);
                }
            }
            
            Reservation createdReservation = reservationService.createReservation(reservation);
            return ResponseEntity.ok(createdReservation);
        } catch (Exception e) {
            System.out.println("ERROR in createReservation: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping
    public ResponseEntity<List<Reservation>> getAllReservations() {
        List<Reservation> reservations = reservationService.getAllReservations();
        return ResponseEntity.ok(reservations);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Reservation> getReservationById(@PathVariable Long id) {
        Optional<Reservation> reservation = reservationService.getReservationById(id);
        return reservation.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Reservation> updateReservation(@PathVariable Long id, @RequestBody Reservation reservationDetails) {
        Reservation updatedReservation = reservationService.updateReservation(id, reservationDetails);
        if (updatedReservation != null) {
            return ResponseEntity.ok(updatedReservation);
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<Reservation>> getReservationsByStatus(@PathVariable String status) {
        List<Reservation> reservations = reservationService.getReservationsByStatus(status);
        return ResponseEntity.ok(reservations);
    }

    @GetMapping("/product-type/{productType}")
    public ResponseEntity<List<Reservation>> getReservationsByProductType(@PathVariable String productType) {
        List<Reservation> reservations = reservationService.getReservationsByProductType(productType);
        return ResponseEntity.ok(reservations);
    }

    @GetMapping("/search")
    public ResponseEntity<List<Reservation>> searchReservations(@RequestParam String term) {
        List<Reservation> reservations = reservationService.searchReservations(term);
        return ResponseEntity.ok(reservations);
    }
} 