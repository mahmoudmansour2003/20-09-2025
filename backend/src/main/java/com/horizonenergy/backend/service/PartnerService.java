package com.horizonenergy.backend.service;

import com.horizonenergy.backend.model.Partner;
import com.horizonenergy.backend.model.PartnerRepository;
import com.horizonenergy.backend.model.PartnerStatus;
import com.horizonenergy.backend.model.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class PartnerService {
    
    @Autowired
    private PartnerRepository partnerRepository;
    
    @Autowired
    private UserService userService;

    public List<Partner> getAllPartners() {
        return partnerRepository.findAll();
    }

    public List<Partner> getPartnersByStatus(PartnerStatus status) {
        return partnerRepository.findByStatus(status);
    }

    public List<Partner> getPartnersByBusinessType(String businessType) {
        return partnerRepository.findByBusinessType(businessType);
    }

    public List<Partner> getPartnersByStatusAndBusinessType(PartnerStatus status, String businessType) {
        return partnerRepository.findByStatusAndBusinessType(status, businessType);
    }

    public Partner getPartnerById(Long id) {
        return partnerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Partner not found with id: " + id));
    }

    public Partner getPartnerByUserId(Long userId) {
        return partnerRepository.findByUserId(userId)
                .stream()
                .findFirst()
                .orElse(null);
    }

    public Partner createPartner(Partner partner) {
        partner.setCreatedAt(LocalDateTime.now());
        partner.setStatus(PartnerStatus.PENDING);
        return partnerRepository.save(partner);
    }

    public Partner updatePartner(Long id, Partner partnerDetails) {
        Partner partner = getPartnerById(id);
        
        partner.setCompanyName(partnerDetails.getCompanyName());
        partner.setBusinessType(partnerDetails.getBusinessType());
        partner.setContactPerson(partnerDetails.getContactPerson());
        partner.setEmail(partnerDetails.getEmail());
        partner.setPhoneNumber(partnerDetails.getPhoneNumber());
        partner.setAddress(partnerDetails.getAddress());
        partner.setCity(partnerDetails.getCity());
        partner.setState(partnerDetails.getState());
        partner.setZipCode(partnerDetails.getZipCode());
        partner.setCountry(partnerDetails.getCountry());
        partner.setBusinessDescription(partnerDetails.getBusinessDescription());
        partner.setExperience(partnerDetails.getExperience());
        partner.setCertifications(partnerDetails.getCertifications());
        partner.setReferences(partnerDetails.getReferences());
        partner.setUpdatedAt(LocalDateTime.now());
        
        return partnerRepository.save(partner);
    }

    public Partner updatePartnerStatus(Long id, PartnerStatus status, String adminNotes, User reviewedBy) {
        Partner partner = getPartnerById(id);
        partner.setStatus(status);
        partner.setAdminNotes(adminNotes);
        partner.setReviewedBy(reviewedBy);
        partner.setReviewedAt(LocalDateTime.now());
        partner.setUpdatedAt(LocalDateTime.now());
        
        // If approved, update user role
        if (status == PartnerStatus.APPROVED) {
            User user = partner.getUser();
            user.setRole(partner.getBusinessType().equals("INSTALLER") ? 
                com.horizonenergy.backend.model.Role.INSTALLER :
                partner.getBusinessType().equals("DISTRIBUTOR") ? 
                com.horizonenergy.backend.model.Role.DISTRIBUTOR :
                com.horizonenergy.backend.model.Role.FINANCIAL_CUSTOMER);
            userService.saveUser(user);
        }
        
        return partnerRepository.save(partner);
    }

    public void deletePartner(Long id) {
        Partner partner = getPartnerById(id);
        partnerRepository.delete(partner);
    }

    public boolean isUserPartner(Long userId) {
        Optional<Partner> partner = partnerRepository.findByUserIdAndStatus(userId, PartnerStatus.APPROVED);
        return partner.isPresent();
    }

    public Partner getApprovedPartnerByUserId(Long userId) {
        return partnerRepository.findByUserIdAndStatus(userId, PartnerStatus.APPROVED)
                .orElse(null);
    }

    // Dashboard statistics methods
    public long getTotalPartnerCount() {
        return partnerRepository.count();
    }

    public long getPendingPartnerCount() {
        return partnerRepository.countByStatus(PartnerStatus.PENDING);
    }

    public Partner updatePartnerStatus(Long id, PartnerStatus status, String adminNotes, Long reviewedById) {
        Partner partner = getPartnerById(id);
        partner.setStatus(status);
        partner.setAdminNotes(adminNotes);
        partner.setReviewedBy(userService.findById(reviewedById).orElse(null));
        partner.setReviewedAt(LocalDateTime.now());
        partner.setUpdatedAt(LocalDateTime.now());
        return partnerRepository.save(partner);
    }
} 