package com.horizonenergy.backend.model;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SupportRequestRepository extends JpaRepository<SupportRequest, Long> {
    
    Page<SupportRequest> findByStatus(SupportStatus status, Pageable pageable);
    
    Page<SupportRequest> findByUserId(Long userId, Pageable pageable);
    
    Page<SupportRequest> findByAssignedToId(Long assignedToId, Pageable pageable);
    
    Page<SupportRequest> findByPriority(SupportPriority priority, Pageable pageable);
    
    Page<SupportRequest> findByCategory(SupportCategory category, Pageable pageable);
    
    @Query("SELECT sr FROM SupportRequest sr WHERE " +
           "(:search IS NULL OR LOWER(sr.subject) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(sr.description) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(sr.user.firstName) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(sr.user.lastName) LIKE LOWER(CONCAT('%', :search, '%'))) AND " +
           "(:status IS NULL OR sr.status = :status) AND " +
           "(:priority IS NULL OR sr.priority = :priority) AND " +
           "(:category IS NULL OR sr.category = :category)")
    Page<SupportRequest> findBySearchAndFilters(@Param("search") String search,
                                               @Param("status") SupportStatus status,
                                               @Param("priority") SupportPriority priority,
                                               @Param("category") SupportCategory category,
                                               Pageable pageable);
    
    long countByStatus(SupportStatus status);
    
    long countByStatusAndPriority(SupportStatus status, SupportPriority priority);
    
    // Admin dashboard methods
    List<SupportRequest> findByUser(User user);
    List<SupportRequest> findByStatus(SupportStatus status);
    List<SupportRequest> findByPriority(SupportPriority priority);
    List<SupportRequest> findByCategory(SupportCategory category);
    
    @Query("SELECT sr FROM SupportRequest sr ORDER BY sr.createdAt DESC")
    List<SupportRequest> findTop5ByOrderByCreatedAtDesc();
}