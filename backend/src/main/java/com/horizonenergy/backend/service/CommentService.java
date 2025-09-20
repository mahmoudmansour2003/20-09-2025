package com.horizonenergy.backend.service;

import com.horizonenergy.backend.model.Comment;
import com.horizonenergy.backend.model.CommentRepository;
import com.horizonenergy.backend.model.CommentStatus;
import com.horizonenergy.backend.model.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class CommentService {
    
    @Autowired
    private CommentRepository commentRepository;
    
    @Autowired
    private UserService userService;
    
    @Autowired
    private ProductService productService;
    
    public Comment createComment(Comment comment) {
        comment.setCreatedAt(LocalDateTime.now());
        comment.setUpdatedAt(LocalDateTime.now());
        comment.setStatus(CommentStatus.PENDING);
        return commentRepository.save(comment);
    }
    
    public List<Comment> getAllComments() {
        return commentRepository.findAll();
    }
    
    public List<Comment> getApprovedComments() {
        return commentRepository.findByStatus(CommentStatus.APPROVED);
    }
    
    public List<Comment> getApprovedCommentsByProduct(Long productId) {
        return commentRepository.findApprovedCommentsByProductId(productId);
    }
    
    public List<Comment> getPendingComments() {
        return commentRepository.findByStatus(CommentStatus.PENDING);
    }
    
    public List<Comment> getCommentsByUser(User user) {
        return commentRepository.findByUser(user);
    }
    
    public List<Comment> getCommentsByProduct(Long productId) {
        return commentRepository.findByProductId(productId);
    }
    
    public Page<Comment> getCommentsPage(int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return commentRepository.findAll(pageable);
    }
    
    public Optional<Comment> getCommentById(Long id) {
        return commentRepository.findById(id);
    }
    
    public Comment updateCommentStatus(Long id, String status) {
        Optional<Comment> commentOpt = commentRepository.findById(id);
        if (commentOpt.isPresent()) {
            Comment comment = commentOpt.get();
            comment.setStatus(CommentStatus.valueOf(status.toUpperCase()));
            comment.setUpdatedAt(LocalDateTime.now());
            return commentRepository.save(comment);
        }
        throw new RuntimeException("Comment not found with id: " + id);
    }
    
    public Comment updateCommentStatus(Long id, CommentStatus status) {
        Optional<Comment> commentOpt = commentRepository.findById(id);
        if (commentOpt.isPresent()) {
            Comment comment = commentOpt.get();
            comment.setStatus(status);
            comment.setUpdatedAt(LocalDateTime.now());
            return commentRepository.save(comment);
        }
        throw new RuntimeException("Comment not found with id: " + id);
    }
    
    public void deleteComment(Long id) {
        commentRepository.deleteById(id);
    }
    
    public long getTotalCommentsCount() {
        return commentRepository.count();
    }

    public long getPendingCommentsCount() {
        return commentRepository.countByStatus(CommentStatus.PENDING);
    }

    public long getApprovedCommentsCount() {
        return commentRepository.countByStatus(CommentStatus.APPROVED);
    }

    public long getRejectedCommentsCount() {
        return commentRepository.countByStatus(CommentStatus.REJECTED);
    }

    // Admin dashboard methods
    public long getTotalCommentCount() {
        return commentRepository.count();
    }

    public long getPendingCommentCount() {
        return commentRepository.countByStatus(CommentStatus.PENDING);
    }

    public List<Comment> getRecentComments(int limit) {
        return commentRepository.findTop5ByOrderByCreatedAtDesc();
    }
}