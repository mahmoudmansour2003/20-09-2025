package com.horizonenergy.backend.service;

import com.horizonenergy.backend.model.SupportRequest;
import com.horizonenergy.backend.model.SupportRequestRepository;
import com.horizonenergy.backend.model.SupportStatus;
import com.horizonenergy.backend.model.SupportPriority;
import com.horizonenergy.backend.model.SupportCategory;
import com.horizonenergy.backend.model.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.List;

@Service
public class SupportRequestService {
    
    @Autowired
    private SupportRequestRepository supportRequestRepository;
    
    @Autowired
    private UserService userService;
    
    @Autowired
    private EmailService emailService;
    
    public SupportRequest createSupportRequest(SupportRequest supportRequest) {
        supportRequest.setCreatedAt(LocalDateTime.now());
        supportRequest.setUpdatedAt(LocalDateTime.now());
        supportRequest.setStatus(SupportStatus.OPEN);
        
        SupportRequest savedRequest = supportRequestRepository.save(supportRequest);
        
        // Send email to customer
        sendCustomerEmail(savedRequest);
        
        // Send notification to admin
        sendAdminNotification(savedRequest);
        
        return savedRequest;
    }
    
    public List<SupportRequest> getAllSupportRequests() {
        return supportRequestRepository.findAll();
    }
    
    public List<SupportRequest> getSupportRequestsByUser(User user) {
        return supportRequestRepository.findByUser(user);
    }
    
    public Page<SupportRequest> getSupportRequestsByUser(Long userId, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return supportRequestRepository.findByUserId(userId, pageable);
    }
    
    public List<SupportRequest> getSupportRequestsByStatus(SupportStatus status) {
        return supportRequestRepository.findByStatus(status);
    }
    
    public Page<SupportRequest> getSupportRequestsByStatus(SupportStatus status, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return supportRequestRepository.findByStatus(status, pageable);
    }
    
    public List<SupportRequest> getSupportRequestsByPriority(SupportPriority priority) {
        return supportRequestRepository.findByPriority(priority);
    }
    
    public List<SupportRequest> getSupportRequestsByCategory(SupportCategory category) {
        return supportRequestRepository.findByCategory(category);
    }
    
    public Page<SupportRequest> getSupportRequestsByAssignedTo(Long assignedToId, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return supportRequestRepository.findByAssignedToId(assignedToId, pageable);
    }
    
    public Page<SupportRequest> getSupportRequestsPage(int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return supportRequestRepository.findAll(pageable);
    }
    
    public Optional<SupportRequest> getSupportRequestById(Long id) {
        return supportRequestRepository.findById(id);
    }
    
    public SupportRequest updateSupportRequest(Long id, SupportRequest supportRequest) {
        Optional<SupportRequest> existingRequestOpt = supportRequestRepository.findById(id);
        if (existingRequestOpt.isPresent()) {
            SupportRequest existingRequest = existingRequestOpt.get();
            
            // Update fields if provided
            if (supportRequest.getSubject() != null) {
                existingRequest.setSubject(supportRequest.getSubject());
            }
            if (supportRequest.getDescription() != null) {
                existingRequest.setDescription(supportRequest.getDescription());
            }
            if (supportRequest.getStatus() != null) {
                existingRequest.setStatus(supportRequest.getStatus());
            }
            if (supportRequest.getPriority() != null) {
                existingRequest.setPriority(supportRequest.getPriority());
            }
            if (supportRequest.getCategory() != null) {
                existingRequest.setCategory(supportRequest.getCategory());
            }
            if (supportRequest.getResolution() != null) {
                existingRequest.setResolution(supportRequest.getResolution());
            }
            
            existingRequest.setUpdatedAt(LocalDateTime.now());
            return supportRequestRepository.save(existingRequest);
        }
        throw new RuntimeException("Support request not found with id: " + id);
    }
    
    public SupportRequest updatePriority(Long id, SupportPriority priority) {
        Optional<SupportRequest> supportRequestOpt = supportRequestRepository.findById(id);
        if (supportRequestOpt.isPresent()) {
            SupportRequest supportRequest = supportRequestOpt.get();
            supportRequest.setPriority(priority);
            supportRequest.setUpdatedAt(LocalDateTime.now());
            return supportRequestRepository.save(supportRequest);
        }
        throw new RuntimeException("Support request not found with id: " + id);
    }
    
    public SupportRequest updateCategory(Long id, SupportCategory category) {
        Optional<SupportRequest> supportRequestOpt = supportRequestRepository.findById(id);
        if (supportRequestOpt.isPresent()) {
            SupportRequest supportRequest = supportRequestOpt.get();
            supportRequest.setCategory(category);
            supportRequest.setUpdatedAt(LocalDateTime.now());
            return supportRequestRepository.save(supportRequest);
        }
        throw new RuntimeException("Support request not found with id: " + id);
    }
    
    public SupportRequest assignSupportRequest(Long id, Long assignedToId) {
        Optional<SupportRequest> supportRequestOpt = supportRequestRepository.findById(id);
        if (supportRequestOpt.isPresent()) {
            SupportRequest supportRequest = supportRequestOpt.get();
            supportRequest.setAssignedToId(assignedToId);
            supportRequest.setUpdatedAt(LocalDateTime.now());
            return supportRequestRepository.save(supportRequest);
        }
        throw new RuntimeException("Support request not found with id: " + id);
    }
    
    public void deleteSupportRequest(Long id) {
        supportRequestRepository.deleteById(id);
    }
    
    private void sendCustomerEmail(SupportRequest supportRequest) {
        try {
            String subject = "Support Request Received - Horizop Energy";
            String body = String.format(
                "Dear %s,\n\n" +
                "Thank you for contacting our support team. We have received your request and will respond shortly.\n\n" +
                "Support Request Details:\n" +
                "- Subject: %s\n" +
                "- Description: %s\n" +
                "- Priority: %s\n" +
                "- Category: %s\n" +
                "- Status: %s\n\n" +
                "We will contact you within 24-48 hours to resolve your issue.\n\n" +
                "Best regards,\n" +
                "Horizop Energy Support Team",
                supportRequest.getUser().getFirstName(),
                supportRequest.getSubject(),
                supportRequest.getDescription(),
                supportRequest.getPriority(),
                supportRequest.getCategory(),
                supportRequest.getStatus()
            );
            
            emailService.sendEmail(supportRequest.getUser().getEmail(), subject, body);
        } catch (Exception e) {
            System.err.println("Failed to send customer email: " + e.getMessage());
        }
    }
    
    private void sendAdminNotification(SupportRequest supportRequest) {
        try {
            String subject = "New Support Request - Horizop Energy";
            String body = String.format(
                "A new support request has been received:\n\n" +
                "Customer Details:\n" +
                "- Name: %s %s\n" +
                "- Email: %s\n" +
                "- Phone: %s\n\n" +
                "Support Request Details:\n" +
                "- Subject: %s\n" +
                "- Description: %s\n" +
                "- Priority: %s\n" +
                "- Category: %s\n" +
                "- Status: %s\n\n" +
                "Please review and respond to this support request.\n\n" +
                "Support Request ID: %d\n" +
                "Created: %s",
                supportRequest.getUser().getFirstName(),
                supportRequest.getUser().getLastName(),
                supportRequest.getUser().getEmail(),
                supportRequest.getUser().getPhoneNumber(),
                supportRequest.getSubject(),
                supportRequest.getDescription(),
                supportRequest.getPriority(),
                supportRequest.getCategory(),
                supportRequest.getStatus(),
                supportRequest.getId(),
                supportRequest.getCreatedAt().toString()
            );
            
            emailService.sendEmail("admin@horizopenergy.com", subject, body);
        } catch (Exception e) {
            System.err.println("Failed to send admin notification: " + e.getMessage());
        }
    }
    
    public long getTotalSupportRequestsCount() {
        return supportRequestRepository.count();
    }
    
    public long getOpenSupportRequestsCount() {
        return supportRequestRepository.countByStatus(SupportStatus.OPEN);
    }
    
    public long getInProgressSupportRequestsCount() {
        return supportRequestRepository.countByStatus(SupportStatus.IN_PROGRESS);
    }
    
    public long getResolvedSupportRequestsCount() {
        return supportRequestRepository.countByStatus(SupportStatus.RESOLVED);
    }
    
    public long getClosedSupportRequestsCount() {
        return supportRequestRepository.countByStatus(SupportStatus.CLOSED);
    }
    
    public long getUrgentOpenSupportRequestsCount() {
        return supportRequestRepository.countByStatusAndPriority(SupportStatus.OPEN, SupportPriority.URGENT);
    }

    // Admin dashboard methods
    public long getTotalSupportRequestCount() {
        return supportRequestRepository.count();
    }

    public long getOpenSupportRequestCount() {
        return supportRequestRepository.countByStatus(SupportStatus.OPEN);
    }

    public List<SupportRequest> getRecentSupportRequests(int limit) {
        return supportRequestRepository.findTop5ByOrderByCreatedAtDesc();
    }

    public SupportRequest updateSupportRequest(Long id, String status, String priority, String category) {
        Optional<SupportRequest> supportRequestOpt = getSupportRequestById(id);
        if (!supportRequestOpt.isPresent()) {
            throw new RuntimeException("Support request not found with id: " + id);
        }
        
        SupportRequest supportRequest = supportRequestOpt.get();
        
        if (status != null) {
            supportRequest.setStatus(SupportStatus.valueOf(status.toUpperCase()));
        }
        if (priority != null) {
            supportRequest.setPriority(SupportPriority.valueOf(priority.toUpperCase()));
        }
        if (category != null) {
            supportRequest.setCategory(SupportCategory.valueOf(category.toUpperCase()));
        }
        
        supportRequest.setUpdatedAt(LocalDateTime.now());
        return supportRequestRepository.save(supportRequest);
    }
}