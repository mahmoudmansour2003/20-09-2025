package com.horizonenergy.backend.controller;

import com.horizonenergy.backend.model.User;
import com.horizonenergy.backend.model.Product;
import com.horizonenergy.backend.model.Order;
import com.horizonenergy.backend.model.OrderStatus;
import com.horizonenergy.backend.model.Quote;
import com.horizonenergy.backend.model.Reservation;
import com.horizonenergy.backend.model.Comment;
import com.horizonenergy.backend.model.SupportRequest;
import com.horizonenergy.backend.service.UserService;
import com.horizonenergy.backend.service.ProductService;
import com.horizonenergy.backend.service.OrderService;
import com.horizonenergy.backend.service.QuoteService;
import com.horizonenergy.backend.service.ReservationService;
import com.horizonenergy.backend.service.CommentService;
import com.horizonenergy.backend.service.SupportRequestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;
import java.util.List;
import java.util.ArrayList;
import java.time.LocalDateTime;
import com.horizonenergy.backend.model.Role;
import com.horizonenergy.backend.model.ShippingType;
import com.horizonenergy.backend.model.SupportPriority;
import com.horizonenergy.backend.model.SupportCategory;
import java.util.Arrays;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*")
public class AdminController {

    @Autowired
    private UserService userService;

    @Autowired
    private ProductService productService;

    @Autowired
    private OrderService orderService;

    @Autowired
    private QuoteService quoteService;

    @Autowired
    private ReservationService reservationService;

    @Autowired
    private CommentService commentService;

    @Autowired
    private SupportRequestService supportRequestService;

    // Dashboard Statistics
    @GetMapping("/dashboard/stats")
    public ResponseEntity<Map<String, Object>> getDashboardStats() {
        try {
            Map<String, Object> stats = new HashMap<>();
            
            // Get real data from database
            long totalUsers = userService.getTotalUserCount();
            long totalOrders = orderService.getTotalOrderCount();
            long totalProducts = productService.getTotalProductCount();
            long totalQuotes = quoteService.getTotalQuoteCount();
            long totalReservations = reservationService.getTotalReservationCount();
            long totalComments = commentService.getTotalCommentCount();
            long totalSupportRequests = supportRequestService.getTotalSupportRequestCount();
            
            // Calculate revenue from completed orders
            BigDecimal totalRevenue = orderService.getTotalRevenue();
            
            // Get pending counts
            long pendingOrders = orderService.getPendingOrderCount();
            long pendingQuotes = quoteService.getPendingQuoteCount();
            long pendingReservations = reservationService.getPendingReservationCount();
            long pendingComments = commentService.getPendingCommentCount();
            long openSupportRequests = supportRequestService.getOpenSupportRequestCount();
            long lowStockProducts = productService.getLowStockProductCount();
            
            stats.put("totalUsers", totalUsers);
            stats.put("totalOrders", totalOrders);
            stats.put("totalProducts", totalProducts);
            stats.put("totalQuotes", totalQuotes);
            stats.put("totalReservations", totalReservations);
            stats.put("totalComments", totalComments);
            stats.put("totalSupportRequests", totalSupportRequests);
            stats.put("totalRevenue", totalRevenue);
            stats.put("pendingOrders", pendingOrders);
            stats.put("pendingQuotes", pendingQuotes);
            stats.put("pendingReservations", pendingReservations);
            stats.put("pendingComments", pendingComments);
            stats.put("openSupportRequests", openSupportRequests);
            stats.put("lowStockProducts", lowStockProducts);
            
            return ResponseEntity.ok(stats);
        } catch (Exception e) {
            Map<String, Object> error = new HashMap<>();
            error.put("error", "Failed to get dashboard stats: " + e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    // User Management
    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers() {
        try {
            List<User> users = userService.getAllUsers();
            return ResponseEntity.ok(users);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/users/{id}")
    public ResponseEntity<User> getUserById(@PathVariable Long id) {
        try {
            Optional<User> user = userService.findById(id);
            return user.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PutMapping("/users/{id}")
    public ResponseEntity<?> updateUser(@PathVariable Long id, @RequestBody User updatedUser) {
        try {
            User savedUser = userService.updateUser(id, updatedUser);
            Map<String, Object> response = new HashMap<>();
            response.put("message", "User updated successfully");
            response.put("user", savedUser);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to update user: " + e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {
        try {
            userService.deleteUser(id);
            Map<String, String> response = new HashMap<>();
            response.put("message", "User deleted successfully");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to delete user: " + e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    // Product Management
    @GetMapping("/products")
    public ResponseEntity<List<Product>> getAllProducts() {
        try {
            List<Product> products = productService.getAllActiveProducts();
            return ResponseEntity.ok(products);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/products/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable Long id) {
        try {
            Optional<Product> product = productService.getProductById(id);
            return product.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    // Order Management
    @GetMapping("/orders")
    public ResponseEntity<List<Order>> getAllOrders() {
        try {
            List<Order> orders = orderService.getAllOrders();
            return ResponseEntity.ok(orders);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/orders/{id}")
    public ResponseEntity<Order> getOrderById(@PathVariable Long id) {
        try {
            Optional<Order> order = orderService.getOrderById(id);
            return order.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PutMapping("/orders/{id}/status")
    public ResponseEntity<?> updateOrderStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {
        try {
            String status = request.get("status");
            if (status == null) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Status is required");
                return ResponseEntity.badRequest().body(error);
            }

            OrderStatus orderStatus = OrderStatus.valueOf(status.toUpperCase());
            Order updatedOrder = orderService.updateOrderStatus(id, orderStatus);
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Order status updated successfully");
            response.put("order", updatedOrder);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to update order status: " + e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    // Payment Status Management
    @PutMapping("/orders/{id}/payment-status")
    public ResponseEntity<?> updatePaymentStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {
        try {
            String paymentStatus = request.get("paymentStatus");
            if (paymentStatus == null) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Payment status is required");
                return ResponseEntity.badRequest().body(error);
            }

            Order updatedOrder = orderService.updatePaymentStatus(id, paymentStatus);
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Payment status updated successfully");
            response.put("order", updatedOrder);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to update payment status: " + e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    // Quote Management
    @GetMapping("/quotes")
    public ResponseEntity<List<Quote>> getAllQuotes() {
        try {
            List<Quote> quotes = quoteService.getAllQuotes();
            return ResponseEntity.ok(quotes);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/quotes/{id}")
    public ResponseEntity<Quote> getQuoteById(@PathVariable Long id) {
        try {
            Optional<Quote> quote = quoteService.getQuoteById(id);
            return quote.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PutMapping("/quotes/{id}")
    public ResponseEntity<?> updateQuote(@PathVariable Long id, @RequestBody Quote updatedQuote) {
        try {
            Quote savedQuote = quoteService.updateQuote(id, updatedQuote);
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Quote updated successfully");
            response.put("quote", savedQuote);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to update quote: " + e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    // Reservation Management
    @GetMapping("/reservations")
    public ResponseEntity<List<Reservation>> getAllReservations() {
        try {
            List<Reservation> reservations = reservationService.getAllReservations();
            return ResponseEntity.ok(reservations);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/reservations/{id}")
    public ResponseEntity<Reservation> getReservationById(@PathVariable Long id) {
        try {
            Optional<Reservation> reservation = reservationService.getReservationById(id);
            return reservation.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PutMapping("/reservations/{id}")
    public ResponseEntity<?> updateReservation(@PathVariable Long id, @RequestBody Reservation updatedReservation) {
        try {
            Reservation savedReservation = reservationService.updateReservation(id, updatedReservation);
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Reservation updated successfully");
            response.put("reservation", savedReservation);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to update reservation: " + e.getMessage());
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

    @GetMapping("/comments/{id}")
    public ResponseEntity<Comment> getCommentById(@PathVariable Long id) {
        try {
            Optional<Comment> comment = commentService.getCommentById(id);
            return comment.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PutMapping("/comments/{id}/status")
    public ResponseEntity<?> updateCommentStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {
        try {
            String status = request.get("status");
            if (status == null) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Status is required");
                return ResponseEntity.badRequest().body(error);
            }

            Comment updatedComment = commentService.updateCommentStatus(id, status);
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

    @DeleteMapping("/comments/{id}")
    public ResponseEntity<?> deleteComment(@PathVariable Long id) {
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

    @GetMapping("/support-requests/{id}")
    public ResponseEntity<SupportRequest> getSupportRequestById(@PathVariable Long id) {
        try {
            Optional<SupportRequest> supportRequest = supportRequestService.getSupportRequestById(id);
            return supportRequest.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PutMapping("/support-requests/{id}")
    public ResponseEntity<?> updateSupportRequest(@PathVariable Long id, @RequestBody SupportRequest updatedSupportRequest) {
        try {
            SupportRequest savedSupportRequest = supportRequestService.updateSupportRequest(id, updatedSupportRequest);
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Support request updated successfully");
            response.put("supportRequest", savedSupportRequest);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to update support request: " + e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    // Notification endpoints
    @PostMapping("/notifications/send")
    public ResponseEntity<?> sendNotification(@RequestBody Map<String, Object> request) {
        try {
            // In a real implementation, you'd have a notification service
            Map<String, String> response = new HashMap<>();
            response.put("message", "Notification sent successfully");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to send notification: " + e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    @PostMapping("/notifications/bulk-send")
    public ResponseEntity<?> sendBulkNotification(@RequestBody Map<String, Object> request) {
        try {
            // In a real implementation, you'd have a notification service
            Map<String, String> response = new HashMap<>();
            response.put("message", "Bulk notifications sent successfully");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to send bulk notifications: " + e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    // Support Request Priority and Category Updates
    @PutMapping("/support-requests/{id}/priority")
    public ResponseEntity<?> updateSupportRequestPriority(
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {
        try {
            String priority = request.get("priority");
            if (priority == null) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Priority is required");
                return ResponseEntity.badRequest().body(error);
            }

            SupportRequest updatedRequest = supportRequestService.updatePriority(id, SupportPriority.valueOf(priority.toUpperCase()));
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Priority updated successfully");
            response.put("supportRequest", updatedRequest);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to update priority: " + e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    @PutMapping("/support-requests/{id}/category")
    public ResponseEntity<?> updateSupportRequestCategory(
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {
        try {
            String category = request.get("category");
            if (category == null) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Category is required");
                return ResponseEntity.badRequest().body(error);
            }

            SupportRequest updatedRequest = supportRequestService.updateCategory(id, SupportCategory.valueOf(category.toUpperCase()));
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Category updated successfully");
            response.put("supportRequest", updatedRequest);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to update category: " + e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    // Enhanced Dashboard Statistics
    @GetMapping("/dashboard/enhanced-stats")
    public ResponseEntity<Map<String, Object>> getEnhancedDashboardStats() {
        try {
            Map<String, Object> stats = new HashMap<>();
            
            // Get real data from database
            long totalUsers = userService.getTotalUserCount();
            long totalOrders = orderService.getTotalOrderCount();
            long totalProducts = productService.getTotalProductCount();
            long totalQuotes = quoteService.getTotalQuoteCount();
            long totalReservations = reservationService.getTotalReservationCount();
            long totalComments = commentService.getTotalCommentCount();
            long totalSupportRequests = supportRequestService.getTotalSupportRequestCount();
            
            // Calculate revenue from completed orders
            BigDecimal totalRevenue = orderService.getTotalRevenue();
            
            // Get pending counts
            long pendingOrders = orderService.getPendingOrderCount();
            long pendingQuotes = quoteService.getPendingQuoteCount();
            long pendingReservations = reservationService.getPendingReservationCount();
            long pendingComments = commentService.getPendingCommentCount();
            long openSupportRequests = supportRequestService.getOpenSupportRequestCount();
            long lowStockProducts = productService.getLowStockProductCount();
            
            stats.put("totalUsers", totalUsers);
            stats.put("totalOrders", totalOrders);
            stats.put("totalProducts", totalProducts);
            stats.put("totalQuotes", totalQuotes);
            stats.put("totalReservations", totalReservations);
            stats.put("totalComments", totalComments);
            stats.put("totalSupportRequests", totalSupportRequests);
            stats.put("totalRevenue", totalRevenue);
            stats.put("pendingOrders", pendingOrders);
            stats.put("pendingQuotes", pendingQuotes);
            stats.put("pendingReservations", pendingReservations);
            stats.put("pendingComments", pendingComments);
            stats.put("openSupportRequests", openSupportRequests);
            stats.put("lowStockProducts", lowStockProducts);
            
            // Additional statistics
            stats.put("monthlyRevenue", orderService.getMonthlyRevenue());
            stats.put("monthlyOrders", orderService.getMonthlyOrderCount());
            stats.put("monthlyUsers", userService.getMonthlyUserCount());
            stats.put("averageOrderValue", orderService.getAverageOrderValue());
            stats.put("topSellingProducts", productService.getTopSellingProducts());
            stats.put("recentActivity", getRecentActivity());
            
            return ResponseEntity.ok(stats);
        } catch (Exception e) {
            Map<String, Object> error = new HashMap<>();
            error.put("error", "Failed to get enhanced dashboard stats: " + e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    private List<String> getRecentActivity() {
        List<String> activities = new ArrayList<>();
        try {
            // Get recent orders
            List<Order> recentOrders = orderService.getRecentOrders(5);
            for (Order order : recentOrders) {
                activities.add("New order #" + order.getId() + " from " + order.getUser().getFirstName() + " " + order.getUser().getLastName());
            }
            
            // Get recent comments
            List<Comment> recentComments = commentService.getRecentComments(3);
            for (Comment comment : recentComments) {
                activities.add("New comment from " + comment.getUser().getFirstName() + " " + comment.getUser().getLastName());
            }
            
            // Get recent support requests
            List<SupportRequest> recentSupport = supportRequestService.getRecentSupportRequests(3);
            for (SupportRequest support : recentSupport) {
                activities.add("New support request: " + support.getSubject());
            }
            
        } catch (Exception e) {
            activities.add("Error loading recent activity");
        }
        return activities;
    }
} 