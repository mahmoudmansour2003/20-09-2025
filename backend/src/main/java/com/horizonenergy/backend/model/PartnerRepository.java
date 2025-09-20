package com.horizonenergy.backend.model;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface PartnerRepository extends JpaRepository<Partner, Long> {
    List<Partner> findByStatus(PartnerStatus status);
    List<Partner> findByUserId(Long userId);
    Optional<Partner> findByUserIdAndStatus(Long userId, PartnerStatus status);
    List<Partner> findByBusinessType(String businessType);
    List<Partner> findByStatusAndBusinessType(PartnerStatus status, String businessType);
    
    // Dashboard statistics methods
    long countByStatus(PartnerStatus status);
} 