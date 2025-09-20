package com.horizonenergy.backend.service;

import com.horizonenergy.backend.model.Quote;
import com.horizonenergy.backend.model.QuoteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;
import java.time.LocalDateTime;

@Service
public class QuoteService {
    
    @Autowired
    private QuoteRepository quoteRepository;
    
    @Autowired
    private EmailService emailService;
    
    public Quote createQuote(Quote quote) {
        Quote savedQuote = quoteRepository.save(quote);
        
        // Send email to customer
        sendCustomerEmail(savedQuote);
        
        // Send notification to admin
        sendAdminNotification(savedQuote);
        
        return savedQuote;
    }
    
    public List<Quote> getAllQuotes() {
        return quoteRepository.findAll();
    }
    
    public Optional<Quote> getQuoteById(Long id) {
        return quoteRepository.findById(id);
    }
    
    public Quote updateQuote(Long id, Quote quote) {
        if (quoteRepository.existsById(id)) {
            quote.setId(id);
            return quoteRepository.save(quote);
        }
        throw new RuntimeException("Quote not found with id: " + id);
    }
    
    public void deleteQuote(Long id) {
        quoteRepository.deleteById(id);
    }
    
    public List<Quote> getQuotesByStatus(String status) {
        return quoteRepository.findByStatus(status);
    }
    
    public List<Quote> searchQuotes(String searchTerm) {
        return quoteRepository.findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCase(searchTerm, searchTerm);
    }
    
    private void sendCustomerEmail(Quote quote) {
        try {
            String subject = "Quote Request Received - Horizop Energy";
            String body = String.format(
                "Dear %s %s,\n\n" +
                "Thank you for your quote request. We have received your information and will review it shortly.\n\n" +
                "Quote Details:\n" +
                "- Name: %s %s\n" +
                "- Email: %s\n" +
                "- Phone: %s\n" +
                "- Postcode: %s\n" +
                "- House Number: %s\n" +
                "- Place: %s\n" +
                "- Business/Private: %s\n" +
                "- Wall/Post: %s\n" +
                "- Dynamic Load Balancing: %s\n" +
                "- Number of Cars: %s\n" +
                "- Distance to Meter: %s\n" +
                "- Meter Box Appearance: %s\n" +
                "- Has WiFi: %s\n" +
                "- Remarks: %s\n\n" +
                "We will contact you within 24-48 hours with a detailed quote.\n\n" +
                "Best regards,\n" +
                "Horizop Energy Team",
                quote.getFirstName(),
                quote.getLastName(),
                quote.getFirstName(),
                quote.getLastName(),
                quote.getEmail(),
                quote.getPhoneNumber(),
                quote.getPostcode(),
                quote.getHouseNumber(),
                quote.getPlaceName(),
                quote.getBusinessOrPrivate(),
                quote.getWallOrPost(),
                quote.getDynamicLoadBalancing(),
                quote.getNumberOfCars(),
                quote.getDistanceToMeter(),
                quote.getMeterBoxAppearance(),
                quote.getHasWifi(),
                quote.getRemarks() != null ? quote.getRemarks() : "None"
            );
            
            emailService.sendEmail(quote.getEmail(), subject, body);
        } catch (Exception e) {
            System.err.println("Failed to send customer email: " + e.getMessage());
        }
    }
    
    private void sendAdminNotification(Quote quote) {
        try {
            String subject = "New Quote Request - Horizop Energy";
            String body = String.format(
                "A new quote request has been received:\n\n" +
                "Customer Details:\n" +
                "- Name: %s %s\n" +
                "- Email: %s\n" +
                "- Phone: %s\n" +
                "- Postcode: %s\n" +
                "- House Number: %s\n" +
                "- Place: %s\n" +
                "- Business/Private: %s\n" +
                "- Wall/Post: %s\n" +
                "- Dynamic Load Balancing: %s\n" +
                "- Number of Cars: %s\n" +
                "- Distance to Meter: %s\n" +
                "- Meter Box Appearance: %s\n" +
                "- Has WiFi: %s\n" +
                "- Remarks: %s\n\n" +
                "Please review and respond to this quote request.\n\n" +
                "Quote ID: %d\n" +
                "Created: %s",
                quote.getFirstName(),
                quote.getLastName(),
                quote.getEmail(),
                quote.getPhoneNumber(),
                quote.getPostcode(),
                quote.getHouseNumber(),
                quote.getPlaceName(),
                quote.getBusinessOrPrivate(),
                quote.getWallOrPost(),
                quote.getDynamicLoadBalancing(),
                quote.getNumberOfCars(),
                quote.getDistanceToMeter(),
                quote.getMeterBoxAppearance(),
                quote.getHasWifi(),
                quote.getRemarks() != null ? quote.getRemarks() : "None",
                quote.getId(),
                quote.getCreatedAt().toString()
            );
            
            emailService.sendEmail("admin@horizopenergy.com", subject, body);
        } catch (Exception e) {
            System.err.println("Failed to send admin notification: " + e.getMessage());
        }
    }

    // Admin dashboard methods
    public long getTotalQuoteCount() {
        return quoteRepository.count();
    }

    public long getPendingQuoteCount() {
        return quoteRepository.countByStatus("PENDING");
    }
}