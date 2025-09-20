package com.horizonenergy.backend.controller;

import com.horizonenergy.backend.model.Comment;
import com.horizonenergy.backend.model.User;
import com.horizonenergy.backend.model.Product;
import com.horizonenergy.backend.dto.CommentRequest;
import com.horizonenergy.backend.service.CommentService;
import com.horizonenergy.backend.service.UserService;
import com.horizonenergy.backend.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class CommentController {

    @Autowired
    private CommentService commentService;

    @Autowired
    private UserService userService;

    @Autowired
    private ProductService productService;

    // Public endpoints
    @PostMapping("/comments")
    public ResponseEntity<?> createComment(@RequestBody CommentRequest commentRequest) {
        try {
            System.out.println("=== COMMENT REQUEST DEBUG ===");
            System.out.println("Received comment request: " + commentRequest);
            System.out.println("User ID: " + commentRequest.getUserId());
            System.out.println("Product ID: " + commentRequest.getProductId());
            System.out.println("Content: " + commentRequest.getContent());
            System.out.println("Rating: " + commentRequest.getRating());
            System.out.println("=============================");
            
            // Validate required fields
            if (commentRequest.getUserId() == null) {
                System.out.println("ERROR: User ID is null");
                Map<String, String> error = new HashMap<>();
                error.put("error", "User ID is required");
                return ResponseEntity.badRequest().body(error);
            }
            if (commentRequest.getContent() == null || commentRequest.getContent().trim().isEmpty()) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Comment content is required");
                return ResponseEntity.badRequest().body(error);
            }

            // Fetch user and product from database
            Optional<User> userOpt = userService.findById(Long.valueOf(commentRequest.getUserId()));
            if (!userOpt.isPresent()) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "User not found");
                return ResponseEntity.badRequest().body(error);
            }

            Optional<Product> productOpt = Optional.empty();
            if (commentRequest.getProductId() != null) {
                productOpt = productService.getProductById(Long.valueOf(commentRequest.getProductId()));
                if (!productOpt.isPresent()) {
                    Map<String, String> error = new HashMap<>();
                    error.put("error", "Product not found");
                    return ResponseEntity.badRequest().body(error);
                }
            }

            // Create comment object
            Comment comment = new Comment();
            comment.setUser(userOpt.get());
            if (productOpt.isPresent()) {
                comment.setProduct(productOpt.get());
            }
            comment.setContent(commentRequest.getContent());
            comment.setRating(commentRequest.getRating());

            Comment savedComment = commentService.createComment(comment);
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Comment submitted successfully and is pending moderation");
            response.put("comment", savedComment);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            System.out.println("ERROR in createComment: " + e.getMessage());
            e.printStackTrace();
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to create comment: " + e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    @GetMapping("/products/{productId}/comments")
    public ResponseEntity<List<Comment>> getApprovedCommentsByProduct(@PathVariable Long productId) {
        try {
            List<Comment> comments = commentService.getApprovedCommentsByProduct(productId);
            return ResponseEntity.ok(comments);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    // Admin endpoints are handled by AdminController to avoid conflicts
}