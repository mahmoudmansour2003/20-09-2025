package com.horizonenergy.backend.controller;

import com.horizonenergy.backend.model.*;
import com.horizonenergy.backend.service.OrderService;
import com.horizonenergy.backend.service.ProductService;
import com.horizonenergy.backend.service.UserService;
import com.horizonenergy.backend.service.InvoiceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.util.*;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @Autowired
    private ProductService productService;

    @Autowired
    private UserService userService;

    @Autowired
    private InvoiceService invoiceService;

    @PostMapping("/purchase/initiate")
    public ResponseEntity<?> initiatePurchase(@RequestBody PurchaseRequest request) {
        try {
            // Validate user authentication (this would be handled by Spring Security in production)
            // For now, we'll assume the user is authenticated
            
            // Validate products
            List<OrderItem> orderItems = new ArrayList<>();
            BigDecimal totalAmount = BigDecimal.ZERO;
            
            for (PurchaseItemRequest itemRequest : request.getItems()) {
                Optional<Product> productOpt = productService.getProductById(itemRequest.getProductId());
                if (!productOpt.isPresent()) {
                    return ResponseEntity.badRequest().body(Map.of("error", "Product not found: " + itemRequest.getProductId()));
                }
                
                Product product = productOpt.get();
                if (!productService.isProductAvailableForPurchase(product.getId())) {
                    return ResponseEntity.badRequest().body(Map.of("error", "Product not available for purchase: " + product.getName()));
                }
                
                BigDecimal itemTotal = product.getPrice().multiply(new BigDecimal(itemRequest.getQuantity()));
                totalAmount = totalAmount.add(itemTotal);
                
                OrderItem orderItem = new OrderItem();
                orderItem.setProduct(product);
                orderItem.setQuantity(itemRequest.getQuantity());
                orderItem.setPrice(product.getPrice());
                orderItems.add(orderItem);
            }
            
            // Calculate shipping cost
            BigDecimal shippingCost = orderService.calculateShippingCost(request.getShippingType(), totalAmount);
            totalAmount = totalAmount.add(shippingCost);
            
            // Create order
            Order order = new Order();
            System.out.println("Looking for user with email: " + request.getUserEmail());
            User user = userService.findByEmail(request.getUserEmail());
            if (user == null) {
                System.out.println("User not found with email: " + request.getUserEmail());
                return ResponseEntity.badRequest().body(Map.of("error", "User not found with email: " + request.getUserEmail()));
            }
            System.out.println("Found user: " + user.getFirstName() + " " + user.getLastName());
            order.setUser(user);
            order.setTotalAmount(totalAmount);
            order.setShippingAddress(request.getShippingAddress());
            order.setShippingCity(request.getShippingCity());
            order.setShippingState(request.getShippingState());
            order.setShippingZipCode(request.getShippingZipCode());
            order.setShippingCountry(request.getShippingCountry());
            order.setShippingType(request.getShippingType());
            order.setShippingCost(shippingCost);
            order.setPaymentMethod(request.getPaymentMethod());
            order.setPaymentStatus("PENDING"); // Set initial payment status
            order.setStatus(OrderStatus.PENDING); // Set initial order status
            
            // Validate order
            if (!orderService.validateOrder(order, orderItems)) {
                return ResponseEntity.badRequest().body(Map.of("error", "Invalid order data"));
            }
            
            // Create the order
            Order createdOrder = orderService.createOrder(order, orderItems);
            
            Map<String, Object> response = new HashMap<>();
            response.put("orderId", createdOrder.getId());
            response.put("trackingNumber", createdOrder.getTrackingNumber());
            response.put("totalAmount", createdOrder.getTotalAmount());
            response.put("status", createdOrder.getStatus());
            response.put("message", "Order created successfully");
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Failed to create order: " + e.getMessage()));
        }
    }

    @PostMapping("/purchase/confirm")
    public ResponseEntity<?> confirmPurchase(@RequestBody PaymentConfirmationRequest request) {
        try {
            Optional<Order> orderOpt = orderService.getOrderById(request.getOrderId());
            if (!orderOpt.isPresent()) {
                return ResponseEntity.badRequest().body(Map.of("error", "Order not found"));
            }
            
            Order order = orderOpt.get();
            
            // Mock payment processing
            String paymentStatus = "COMPLETED"; // In real implementation, this would be determined by payment processor
            String transactionId = "MOCK-" + System.currentTimeMillis();
            
            // Update order with payment information
            Order updatedOrder = orderService.updatePaymentStatus(order.getId(), paymentStatus, transactionId);
            
            Map<String, Object> response = new HashMap<>();
            response.put("orderId", updatedOrder.getId());
            response.put("paymentStatus", updatedOrder.getPaymentStatus());
            response.put("transactionId", updatedOrder.getPaymentTransactionId());
            response.put("message", "Payment confirmed successfully");
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Failed to confirm payment: " + e.getMessage()));
        }
    }

    @GetMapping("/{id}/track")
    public ResponseEntity<?> trackOrder(@PathVariable Long id) {
        try {
            Optional<Order> orderOpt = orderService.getOrderById(id);
            if (!orderOpt.isPresent()) {
                return ResponseEntity.notFound().build();
            }
            
            Order order = orderOpt.get();
            
            Map<String, Object> trackingInfo = new HashMap<>();
            trackingInfo.put("orderId", order.getId());
            trackingInfo.put("trackingNumber", order.getTrackingNumber());
            trackingInfo.put("status", order.getStatus());
            trackingInfo.put("paymentStatus", order.getPaymentStatus());
            trackingInfo.put("createdAt", order.getCreatedAt());
            trackingInfo.put("updatedAt", order.getUpdatedAt());
            trackingInfo.put("shippingAddress", order.getShippingAddress() + ", " + 
                           order.getShippingCity() + ", " + order.getShippingState() + " " + 
                           order.getShippingZipCode() + ", " + order.getShippingCountry());
            trackingInfo.put("shippingType", order.getShippingType());
            trackingInfo.put("totalAmount", order.getTotalAmount());
            
            return ResponseEntity.ok(trackingInfo);
            
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Failed to track order: " + e.getMessage()));
        }
    }

    @GetMapping("/tracking/{trackingNumber}")
    public ResponseEntity<?> trackOrderByNumber(@PathVariable String trackingNumber) {
        try {
            Order order = orderService.getOrderByTrackingNumber(trackingNumber);
            if (order == null) {
                return ResponseEntity.notFound().build();
            }
            
            Map<String, Object> trackingInfo = new HashMap<>();
            trackingInfo.put("orderId", order.getId());
            trackingInfo.put("trackingNumber", order.getTrackingNumber());
            trackingInfo.put("status", order.getStatus());
            trackingInfo.put("paymentStatus", order.getPaymentStatus());
            trackingInfo.put("createdAt", order.getCreatedAt());
            trackingInfo.put("updatedAt", order.getUpdatedAt());
            trackingInfo.put("shippingAddress", order.getShippingAddress() + ", " + 
                           order.getShippingCity() + ", " + order.getShippingState() + " " + 
                           order.getShippingZipCode() + ", " + order.getShippingCountry());
            trackingInfo.put("shippingType", order.getShippingType());
            trackingInfo.put("totalAmount", order.getTotalAmount());
            
            return ResponseEntity.ok(trackingInfo);
            
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Failed to track order: " + e.getMessage()));
        }
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Order>> getUserOrders(@PathVariable Long userId) {
        List<Order> orders = orderService.getOrdersByUserId(userId);
        return ResponseEntity.ok(orders);
    }

    // Admin endpoints
    @GetMapping
    public ResponseEntity<List<Order>> getAllOrders() {
        List<Order> orders = orderService.getAllOrders();
        return ResponseEntity.ok(orders);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateOrderStatus(@PathVariable Long id, @RequestBody StatusUpdateRequest request) {
        try {
            Order updatedOrder = orderService.updateOrderStatus(id, request.getStatus());
            return ResponseEntity.ok(updatedOrder);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Failed to update order status: " + e.getMessage()));
        }
    }

    @PutMapping("/{id}/tracking")
    public ResponseEntity<?> addTrackingNumber(@PathVariable Long id, @RequestBody TrackingUpdateRequest request) {
        try {
            Order updatedOrder = orderService.addTrackingNumber(id, request.getTrackingNumber());
            return ResponseEntity.ok(updatedOrder);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Failed to add tracking number: " + e.getMessage()));
        }
    }

    // Request/Response classes
    public static class PurchaseRequest {
        private String userEmail;
        private List<PurchaseItemRequest> items;
        private String shippingAddress;
        private String shippingCity;
        private String shippingState;
        private String shippingZipCode;
        private String shippingCountry;
        private ShippingType shippingType;
        private String paymentMethod;

        // Getters and setters
        public String getUserEmail() { return userEmail; }
        public void setUserEmail(String userEmail) { this.userEmail = userEmail; }

        public List<PurchaseItemRequest> getItems() { return items; }
        public void setItems(List<PurchaseItemRequest> items) { this.items = items; }

        public String getShippingAddress() { return shippingAddress; }
        public void setShippingAddress(String shippingAddress) { this.shippingAddress = shippingAddress; }

        public String getShippingCity() { return shippingCity; }
        public void setShippingCity(String shippingCity) { this.shippingCity = shippingCity; }

        public String getShippingState() { return shippingState; }
        public void setShippingState(String shippingState) { this.shippingState = shippingState; }

        public String getShippingZipCode() { return shippingZipCode; }
        public void setShippingZipCode(String shippingZipCode) { this.shippingZipCode = shippingZipCode; }

        public String getShippingCountry() { return shippingCountry; }
        public void setShippingCountry(String shippingCountry) { this.shippingCountry = shippingCountry; }

        public ShippingType getShippingType() { return shippingType; }
        public void setShippingType(ShippingType shippingType) { this.shippingType = shippingType; }

        public String getPaymentMethod() { return paymentMethod; }
        public void setPaymentMethod(String paymentMethod) { this.paymentMethod = paymentMethod; }
    }

    public static class PurchaseItemRequest {
        private Long productId;
        private Integer quantity;

        public Long getProductId() { return productId; }
        public void setProductId(Long productId) { this.productId = productId; }

        public Integer getQuantity() { return quantity; }
        public void setQuantity(Integer quantity) { this.quantity = quantity; }
    }

    public static class PaymentConfirmationRequest {
        private Long orderId;
        private String paymentMethod;
        private String transactionId;

        public Long getOrderId() { return orderId; }
        public void setOrderId(Long orderId) { this.orderId = orderId; }

        public String getPaymentMethod() { return paymentMethod; }
        public void setPaymentMethod(String paymentMethod) { this.paymentMethod = paymentMethod; }

        public String getTransactionId() { return transactionId; }
        public void setTransactionId(String transactionId) { this.transactionId = transactionId; }
    }

    public static class StatusUpdateRequest {
        private OrderStatus status;

        public OrderStatus getStatus() { return status; }
        public void setStatus(OrderStatus status) { this.status = status; }
    }

    public static class TrackingUpdateRequest {
        private String trackingNumber;

        public String getTrackingNumber() { return trackingNumber; }
        public void setTrackingNumber(String trackingNumber) { this.trackingNumber = trackingNumber; }
    }

    // Invoice Download Endpoint
    @GetMapping("/{id}/invoice")
    public ResponseEntity<byte[]> downloadInvoice(@PathVariable Long id) {
        try {
            byte[] pdfBytes = invoiceService.generateInvoicePdf(id);
            
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_PDF);
            headers.setContentDispositionFormData("attachment", "invoice-" + id + ".pdf");
            headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
            
            return ResponseEntity.ok()
                    .headers(headers)
                    .body(pdfBytes);
                    
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
} 