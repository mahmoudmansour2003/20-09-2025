package com.horizonenergy.backend.controller;

import com.horizonenergy.backend.model.SupportRequest;
import com.horizonenergy.backend.model.SupportStatus;
import com.horizonenergy.backend.model.SupportPriority;
import com.horizonenergy.backend.model.SupportCategory;
import com.horizonenergy.backend.service.SupportRequestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.ArrayList;
import java.util.List;
import java.time.LocalDateTime;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import com.horizonenergy.backend.model.User;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class SupportRequestController {

    @Autowired
    private SupportRequestService supportRequestService;

    // Public endpoints
    @PostMapping("/support-requests")
    public ResponseEntity<?> createSupportRequest(@RequestBody SupportRequest supportRequest) {
        try {
            SupportRequest savedRequest = supportRequestService.createSupportRequest(supportRequest);
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Support request submitted successfully");
            response.put("request", savedRequest);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to create support request: " + e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    @GetMapping("/users/{userId}/support-requests")
    public ResponseEntity<Page<SupportRequest>> getUserSupportRequests(
            @PathVariable Long userId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Page<SupportRequest> requests = supportRequestService.getSupportRequestsByUser(userId, page, size);
            return ResponseEntity.ok(requests);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    // All admin endpoints are handled by AdminController to avoid conflicts
} 