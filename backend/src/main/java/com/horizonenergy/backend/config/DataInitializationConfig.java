package com.horizonenergy.backend.config;

import com.horizonenergy.backend.model.User;
import com.horizonenergy.backend.model.Role;
import com.horizonenergy.backend.model.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import jakarta.annotation.PostConstruct;

@Component
public class DataInitializationConfig {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostConstruct
    public void initializeData() {
        String email = "admin@horizopenergy.com";
        
        // Use existsByEmail to avoid IncorrectResultSizeDataAccessException
        if (!userRepository.existsByEmail(email)) {
            User adminUser = new User();
            adminUser.setFirstName("Admin");
            adminUser.setLastName("User");
            adminUser.setEmail(email);
            adminUser.setPassword(passwordEncoder.encode("admin123"));
            adminUser.setCompanyName("Horizop Energy");
            adminUser.setRole(Role.ADMIN);
            adminUser.setEmailVerified(true);
            
            userRepository.save(adminUser);
            System.out.println("Admin user created successfully!");
            System.out.println("Email: " + email);
            System.out.println("Password: admin123");
        } else {
            System.out.println("Admin user already exists in DataInitializationConfig!");
        }
    }
} 