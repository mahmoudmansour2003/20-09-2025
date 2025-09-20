package com.horizonenergy.backend.service;

import com.horizonenergy.backend.model.*;
import com.horizonenergy.backend.model.OrderRepository;
import com.horizonenergy.backend.model.OrderItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class OrderService {
    
    @Autowired
    private OrderRepository orderRepository;
    
    @Autowired
    private OrderItemRepository orderItemRepository;
    
    @Autowired
    private ProductService productService;
    
    @Autowired
    private EmailService emailService;

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    public Optional<Order> getOrderById(Long id) {
        return orderRepository.findById(id);
    }

    public List<Order> getOrdersByUser(User user) {
        return orderRepository.findByUser(user);
    }

    public List<Order> getOrdersByUserId(Long userId) {
        return orderRepository.findByUserId(userId);
    }

    public Order createOrder(Order order) {
        // Set order details
        order.setOrderNumber(generateOrderNumber());
        order.setCreatedAt(LocalDateTime.now());
        order.setUpdatedAt(LocalDateTime.now());
        
        // Calculate total amount
        BigDecimal totalAmount = BigDecimal.ZERO;
        for (OrderItem item : order.getOrderItems()) {
            Product product = productService.getProductById(item.getProduct().getId()).orElse(null);
            if (product != null) {
                item.setPrice(product.getPrice());
                item.setTotalPrice(product.getPrice().multiply(BigDecimal.valueOf(item.getQuantity())));
                totalAmount = totalAmount.add(item.getTotalPrice());
            }
        }
        order.setTotalAmount(totalAmount);
        
        // Save order
        Order savedOrder = orderRepository.save(order);
        
        // Save order items
        for (OrderItem item : savedOrder.getOrderItems()) {
            item.setOrder(savedOrder);
            orderItemRepository.save(item);
        }
        
        // Send confirmation email
        try {
            emailService.sendOrderConfirmationEmail(savedOrder);
        } catch (Exception e) {
            // Log error but don't fail the order creation
            System.err.println("Failed to send order confirmation email: " + e.getMessage());
        }
        
        return savedOrder;
    }

    public Order createOrder(Order order, List<OrderItem> orderItems) {
        order.setOrderItems(orderItems);
        return createOrder(order);
    }

    public Order updateOrderStatus(Long orderId, OrderStatus status) {
        Optional<Order> orderOpt = orderRepository.findById(orderId);
        if (orderOpt.isPresent()) {
            Order order = orderOpt.get();
            order.setStatus(status);
            order.setUpdatedAt(LocalDateTime.now());
            return orderRepository.save(order);
        }
        throw new RuntimeException("Order not found with id: " + orderId);
    }

    public Order updatePaymentStatus(Long orderId, String paymentStatus) {
        Optional<Order> orderOpt = orderRepository.findById(orderId);
        if (orderOpt.isPresent()) {
            Order order = orderOpt.get();
            order.setPaymentStatus(paymentStatus);
            order.setUpdatedAt(LocalDateTime.now());
            return orderRepository.save(order);
        }
        throw new RuntimeException("Order not found with id: " + orderId);
    }

    public Order updatePaymentStatus(Long orderId, String paymentStatus, String transactionId) {
        Optional<Order> orderOpt = orderRepository.findById(orderId);
        if (orderOpt.isPresent()) {
            Order order = orderOpt.get();
            order.setPaymentStatus(paymentStatus);
            order.setPaymentTransactionId(transactionId);
            order.setUpdatedAt(LocalDateTime.now());
            return orderRepository.save(order);
        }
        throw new RuntimeException("Order not found with id: " + orderId);
    }

    public Order getOrderByTrackingNumber(String trackingNumber) {
        return orderRepository.findByTrackingNumber(trackingNumber).orElse(null);
    }

    public Order addTrackingNumber(Long orderId, String trackingNumber) {
        Optional<Order> orderOpt = orderRepository.findById(orderId);
        if (orderOpt.isPresent()) {
            Order order = orderOpt.get();
            order.setTrackingNumber(trackingNumber);
            order.setUpdatedAt(LocalDateTime.now());
            return orderRepository.save(order);
        }
        throw new RuntimeException("Order not found with id: " + orderId);
    }

    public BigDecimal calculateShippingCost(ShippingType shippingType, BigDecimal orderTotal) {
        switch (shippingType) {
            case STANDARD:
                return orderTotal.compareTo(new BigDecimal("100")) >= 0 ? BigDecimal.ZERO : new BigDecimal("10.00");
            case EXPRESS:
                return orderTotal.compareTo(new BigDecimal("200")) >= 0 ? new BigDecimal("15.00") : new BigDecimal("25.00");
            default:
                return new BigDecimal("10.00");
        }
    }

    public boolean validateOrder(Order order, List<OrderItem> orderItems) {
        // Validate user
        if (order.getUser() == null || order.getUser().getId() == null) {
            return false;
        }
        
        // Validate order items
        if (orderItems == null || orderItems.isEmpty()) {
            return false;
        }
        
        // Validate each order item
        for (OrderItem item : orderItems) {
            if (item.getProduct() == null || item.getProduct().getId() == null) {
                return false;
            }
            if (item.getQuantity() <= 0) {
                return false;
            }
            
            // Check product availability
            Optional<Product> productOpt = productService.getProductById(item.getProduct().getId());
            if (!productOpt.isPresent() || !productOpt.get().isActive()) {
                return false;
            }
            if (productOpt.get().getStockQuantity() < item.getQuantity()) {
                return false;
            }
        }
        
        // Validate shipping address
        if (order.getShippingAddress() == null || order.getShippingAddress().trim().isEmpty()) {
            return false;
        }
        
        return true;
    }

    public void cancelOrder(Long orderId) {
        Optional<Order> orderOpt = orderRepository.findById(orderId);
        if (orderOpt.isPresent()) {
            Order order = orderOpt.get();
            if (order.getStatus() == OrderStatus.PENDING || order.getStatus() == OrderStatus.CONFIRMED) {
                order.setStatus(OrderStatus.CANCELLED);
                order.setUpdatedAt(LocalDateTime.now());
                orderRepository.save(order);
                
                // Restore product stock
                for (OrderItem item : order.getOrderItems()) {
                    Product product = item.getProduct();
                    product.setStockQuantity(product.getStockQuantity() + item.getQuantity());
                    productService.updateProduct(product.getId(), product);
                }
            } else {
                throw new RuntimeException("Cannot cancel order with status: " + order.getStatus());
            }
        } else {
            throw new RuntimeException("Order not found with id: " + orderId);
        }
    }

    private String generateOrderNumber() {
        return "ORD-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
    }

    // Admin dashboard methods
    public long getTotalOrderCount() {
        return orderRepository.count();
    }

    public long getPendingOrderCount() {
        return orderRepository.countByStatus(OrderStatus.PENDING);
    }

    public BigDecimal getTotalRevenue() {
        return orderRepository.getTotalRevenue();
    }

    public BigDecimal getMonthlyRevenue() {
        LocalDateTime oneMonthAgo = LocalDateTime.now().minusMonths(1);
        return orderRepository.getRevenueAfter(oneMonthAgo);
    }

    public long getMonthlyOrderCount() {
        LocalDateTime oneMonthAgo = LocalDateTime.now().minusMonths(1);
        return orderRepository.countByCreatedAtAfter(oneMonthAgo);
    }

    public BigDecimal getAverageOrderValue() {
        return orderRepository.getAverageOrderValue();
    }

    public List<Order> getRecentOrders(int limit) {
        return orderRepository.findTop5ByOrderByCreatedAtDesc();
    }
}