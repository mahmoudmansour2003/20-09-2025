package com.horizonenergy.backend.controller;

import com.horizonenergy.backend.model.Comment;
import com.horizonenergy.backend.model.SupportRequest;
import com.horizonenergy.backend.model.Partner;
import com.horizonenergy.backend.model.PartnerStatus;
import com.horizonenergy.backend.model.CommentStatus;
import com.horizonenergy.backend.model.SupportStatus;
import com.horizonenergy.backend.model.SupportPriority;
import com.horizonenergy.backend.model.SupportCategory;
import com.horizonenergy.backend.service.CommentService;
import com.horizonenergy.backend.service.SupportRequestService;
import com.horizonenergy.backend.service.PartnerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.ArrayList;
import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/moderator")
@CrossOrigin(origins = "*")
public class ModeratorController {

    @Autowired
    private CommentService commentService;

    @Autowired
    private SupportRequestService supportRequestService;

    @Autowired
    private PartnerService partnerService;


    // Dashboard Statistics for Moderators
    @GetMapping("/dashboard/stats")
    public ResponseEntity<Map<String, Object>> getModeratorDashboardStats() {
        try {
            Map<String, Object> stats = new HashMap<>();
            
            // Get real statistics from services
            long pendingComments = commentService.getPendingCommentCount();
            long totalComments = commentService.getTotalCommentCount();
            long openSupportRequests = supportRequestService.getOpenSupportRequestCount();
            long totalSupportRequests = supportRequestService.getTotalSupportRequestCount();
            long pendingPartners = partnerService.getPendingPartnerCount();
            long totalPartners = partnerService.getTotalPartnerCount();
            
            stats.put("pendingComments", pendingComments);
            stats.put("totalComments", totalComments);
            stats.put("openSupportRequests", openSupportRequests);
            stats.put("totalSupportRequests", totalSupportRequests);
            stats.put("pendingPartners", pendingPartners);
            stats.put("totalPartners", totalPartners);
            
            // Get recent activity (last 5 activities)
            List<String> recentActivity = new ArrayList<>();
            recentActivity.add("System initialized");
            recentActivity.add("Dashboard loaded");
            recentActivity.add("Statistics updated");
            stats.put("recentActivity", recentActivity);
            
            return ResponseEntity.ok(stats);
        } catch (Exception e) {
            Map<String, Object> error = new HashMap<>();
            error.put("error", "Failed to get moderator dashboard stats: " + e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    // Comment Management
    @GetMapping("/comments")
    public ResponseEntity<List<Comment>> getAllComments() {
        try {
            List<Comment> comments = commentService.getAllComments();
            return ResponseEntity.ok(comments);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PutMapping("/comments/{id}/moderate")
    public ResponseEntity<?> moderateCommentStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {
        try {
            String status = request.get("status");
            if (status == null) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Status is required");
                return ResponseEntity.badRequest().body(error);
            }

            CommentStatus commentStatus = CommentStatus.valueOf(status.toUpperCase());
            Comment updatedComment = commentService.updateCommentStatus(id, commentStatus);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Comment status updated successfully");
            response.put("comment", updatedComment);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to update comment status: " + e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    @DeleteMapping("/comments/{id}/moderate")
    public ResponseEntity<?> moderateDeleteComment(@PathVariable Long id) {
        try {
            commentService.deleteComment(id);
            Map<String, String> response = new HashMap<>();
            response.put("message", "Comment deleted successfully");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to delete comment: " + e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    // Support Request Management
    @GetMapping("/support-requests")
    public ResponseEntity<List<SupportRequest>> getAllSupportRequests() {
        try {
            List<SupportRequest> supportRequests = supportRequestService.getAllSupportRequests();
            return ResponseEntity.ok(supportRequests);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PutMapping("/support-requests/{id}/moderate")
    public ResponseEntity<?> moderateSupportRequest(
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {
        try {
            String status = request.get("status");
            String priority = request.get("priority");
            String category = request.get("category");
            
            SupportRequest updatedRequest = supportRequestService.updateSupportRequest(id, status, priority, category);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Support request updated successfully");
            response.put("supportRequest", updatedRequest);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to update support request: " + e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    // Partner Application Management
    @GetMapping("/partners")
    public ResponseEntity<List<Partner>> getAllPartners() {
        try {
            List<Partner> partners = partnerService.getAllPartners();
            return ResponseEntity.ok(partners);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/partners/pending")
    public ResponseEntity<List<Partner>> getPendingPartners() {
        try {
            List<Partner> partners = partnerService.getPartnersByStatus(PartnerStatus.PENDING);
            return ResponseEntity.ok(partners);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PutMapping("/partners/{id}/moderate")
    public ResponseEntity<?> moderatePartnerStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {
        try {
            String statusStr = request.get("status");
            String adminNotes = request.get("adminNotes");
            Long reviewedById = Long.parseLong(request.get("reviewedBy"));

            if (statusStr == null) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Status is required");
                return ResponseEntity.badRequest().body(error);
            }

            PartnerStatus status = PartnerStatus.valueOf(statusStr.toUpperCase());
            
            Partner updatedPartner = partnerService.updatePartnerStatus(id, status, adminNotes, reviewedById);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Partner status updated successfully");
            response.put("partner", updatedPartner);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to update partner status: " + e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

} 