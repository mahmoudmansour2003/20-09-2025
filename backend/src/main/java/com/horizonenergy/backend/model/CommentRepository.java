package com.horizonenergy.backend.model;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CommentRepository extends JpaRepository<Comment, Long> {
    
    Page<Comment> findByStatus(CommentStatus status, Pageable pageable);
    
    Page<Comment> findByProductId(Long productId, Pageable pageable);
    
    Page<Comment> findByUserId(Long userId, Pageable pageable);
    
    @Query("SELECT c FROM Comment c WHERE c.status = 'APPROVED' AND c.product.id = :productId")
    List<Comment> findApprovedCommentsByProductId(@Param("productId") Long productId);
    
    @Query("SELECT c FROM Comment c WHERE " +
           "(:search IS NULL OR LOWER(c.content) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(c.user.firstName) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(c.user.lastName) LIKE LOWER(CONCAT('%', :search, '%'))) AND " +
           "(:status IS NULL OR c.status = :status)")
    Page<Comment> findBySearchAndStatus(@Param("search") String search, 
                                       @Param("status") CommentStatus status, 
                                       Pageable pageable);
    
    long countByStatus(CommentStatus status);
    
    // Admin dashboard methods
    List<Comment> findByStatus(CommentStatus status);
    List<Comment> findByUser(User user);
    List<Comment> findByProductId(Long productId);
    
    @Query("SELECT c FROM Comment c ORDER BY c.createdAt DESC")
    List<Comment> findTop5ByOrderByCreatedAtDesc();
}