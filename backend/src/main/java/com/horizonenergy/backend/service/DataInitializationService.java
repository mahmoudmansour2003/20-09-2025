package com.horizonenergy.backend.service;

import com.horizonenergy.backend.model.Product;
import com.horizonenergy.backend.model.ProductType;
import com.horizonenergy.backend.model.ProductRepository;
import com.horizonenergy.backend.model.User;
import com.horizonenergy.backend.model.Role;
import com.horizonenergy.backend.model.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;

@Service
public class DataInitializationService implements CommandLineRunner {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private UserService userService;

    @Override
    public void run(String... args) throws Exception {
        // Initialize admin user if it doesn't exist
        if (userRepository.count() == 0) {
            initializeAdminUser();
        }
        
        // Only initialize if no products exist
        if (productRepository.count() == 0) {
            initializeProducts();
        }
    }

    private void initializeProducts() {
        // Smart Plug Products
        Product smartPlug = new Product();
        smartPlug.setName("HORIZOP SmartPlug");
        smartPlug.setDescription("The HORIZOP SmartPlug is a sleek, powerful EV charger designed for modern living. It offers up to 22kW for 3-phase and 7.4kW for single-phase AC charging, with easy installation and a 3-year warranty.");
        smartPlug.setPrice(new BigDecimal("649.00"));
        smartPlug.setImage("/images/11kw borne de recharger.png");
        smartPlug.setProductType(ProductType.SMART_PLUG);
        smartPlug.setTag("HOME");
        smartPlug.setPath("/smartplug");
        smartPlug.setActive(true);
        smartPlug.setStockQuantity(50);
        smartPlug.setAvailableForPurchase(true);
        smartPlug.setAvailableForReservation(true);
        smartPlug.setStandardShipping(true);
        smartPlug.setExpressShipping(true);
        smartPlug.setStandardShippingCost(new BigDecimal("15.00"));
        smartPlug.setExpressShippingCost(new BigDecimal("35.00"));
        smartPlug.setFeatures("[\"Contactless RFID payment\", \"Mobile app monitoring\", \"Front LED status bar\", \"Solar PV compatible\", \"Bidirectional charging support\", \"3-year warranty\"]");
        productRepository.save(smartPlug);

        // Fast Plug Products
        Product fastPlug = new Product();
        fastPlug.setName("HORIZOP FastPlug DC Charger");
        fastPlug.setDescription("The HORIZOP FastPlug DC Charger delivers ultra-fast DC charging up to 350kW, making it ideal for high-demand environments. Its modular design ensures maximum uptime and cost efficiency.");
        fastPlug.setPrice(new BigDecimal("12999.00"));
        fastPlug.setImage("/images/EV_Charger15.png");
        fastPlug.setProductType(ProductType.FAST_PLUG);
        fastPlug.setTag("BUSINESS");
        fastPlug.setPath("/fastplug");
        fastPlug.setActive(true);
        fastPlug.setStockQuantity(10);
        fastPlug.setAvailableForPurchase(true);
        fastPlug.setAvailableForReservation(true);
        fastPlug.setStandardShipping(true);
        fastPlug.setExpressShipping(true);
        fastPlug.setStandardShippingCost(new BigDecimal("0.00"));
        fastPlug.setExpressShippingCost(new BigDecimal("25.00"));
        fastPlug.setFeatures("[\"Up to 350kW DC charging\", \"Modular design\", \"14\\\" vandal-resistant touchscreen\", \"Integrated RFID payment\", \"Master-Satellite configurations\", \"Scalable architecture\"]");
        productRepository.save(fastPlug);

        // Mobile Charger Products
        Product mobileCharger = new Product();
        mobileCharger.setName("HORIZOP Mobile Charger");
        mobileCharger.setDescription("The HORIZOP ENERGY 7kW Mobile EV Charger is a compact, portable solution with a weatherproof design and durable 5–10m cable. It features Type 2 connectors and adjustable current.");
        mobileCharger.setPrice(new BigDecimal("899.99"));
        mobileCharger.setImage("/images/EV_Charger1.png");
        mobileCharger.setProductType(ProductType.MOBILE_CHARGER);
        mobileCharger.setTag("MOBILE");
        mobileCharger.setPath("/mobile-charger");
        mobileCharger.setActive(true);
        mobileCharger.setStockQuantity(25);
        mobileCharger.setAvailableForPurchase(true);
        mobileCharger.setAvailableForReservation(true);
        mobileCharger.setStandardShipping(true);
        mobileCharger.setExpressShipping(true);
        mobileCharger.setStandardShippingCost(new BigDecimal("15.00"));
        mobileCharger.setExpressShippingCost(new BigDecimal("35.00"));
        mobileCharger.setFeatures("[\"7kW charging capacity\", \"Weatherproof design\", \"5-10m durable cable\", \"Type 2 connectors\", \"Adjustable current (6A-32A)\", \"Smart scheduling\", \"Remote monitoring\"]");
        productRepository.save(mobileCharger);

        // Accessory Products
        Product cable1 = new Product();
        cable1.setName("Premium EV Charging Cable");
        cable1.setDescription("High-quality Type 2 charging cable with enhanced durability and safety features.");
        cable1.setPrice(new BigDecimal("199.99"));
        cable1.setImage("/images/EV_Charger_Cable1.png");
        cable1.setProductType(ProductType.ACCESSORY);
        cable1.setTag("ACCESSORY");
        cable1.setPath("/store?filter=accessories");
        cable1.setActive(true);
        cable1.setStockQuantity(100);
        cable1.setAvailableForPurchase(true);
        cable1.setAvailableForReservation(true);
        cable1.setStandardShipping(true);
        cable1.setExpressShipping(true);
        cable1.setStandardShippingCost(new BigDecimal("10.00"));
        cable1.setExpressShippingCost(new BigDecimal("25.00"));
        cable1.setFeatures("[\"Type 2 connector\", \"Enhanced durability\", \"Safety features\", \"5m length\", \"Weather resistant\"]");
        productRepository.save(cable1);

        Product cable2 = new Product();
        cable2.setName("Professional EV Charging Cable");
        cable2.setDescription("Professional-grade charging cable designed for commercial installations.");
        cable2.setPrice(new BigDecimal("249.99"));
        cable2.setImage("/images/EV_Charger_Cable2.png");
        cable2.setProductType(ProductType.ACCESSORY);
        cable2.setTag("ACCESSORY");
        cable2.setPath("/store?filter=accessories");
        cable2.setActive(true);
        cable2.setStockQuantity(75);
        cable2.setAvailableForPurchase(true);
        cable2.setAvailableForReservation(true);
        cable2.setStandardShipping(true);
        cable2.setExpressShipping(true);
        cable2.setStandardShippingCost(new BigDecimal("10.00"));
        cable2.setExpressShippingCost(new BigDecimal("25.00"));
        cable2.setFeatures("[\"Professional grade\", \"Commercial use\", \"Enhanced safety\", \"7m length\", \"Industrial durability\"]");
        productRepository.save(cable2);

        Product cable3 = new Product();
        cable3.setName("Ultra-Fast EV Charging Cable");
        cable3.setDescription("Ultra-fast charging cable optimized for high-power charging stations.");
        cable3.setPrice(new BigDecimal("299.99"));
        cable3.setImage("/images/EV_Charger_Cable3.png");
        cable3.setProductType(ProductType.ACCESSORY);
        cable3.setTag("ACCESSORY");
        cable3.setPath("/store?filter=accessories");
        cable3.setActive(true);
        cable3.setStockQuantity(50);
        cable3.setAvailableForPurchase(true);
        cable3.setAvailableForReservation(true);
        cable3.setStandardShipping(true);
        cable3.setExpressShipping(true);
        cable3.setStandardShippingCost(new BigDecimal("10.00"));
        cable3.setExpressShippingCost(new BigDecimal("25.00"));
        cable3.setFeatures("[\"Ultra-fast charging\", \"High-power optimized\", \"Advanced cooling\", \"10m length\", \"Premium materials\"]");
        productRepository.save(cable3);

        Product cable4 = new Product();
        cable4.setName("Compact EV Charging Cable");
        cable4.setDescription("Compact and lightweight charging cable perfect for portable use.");
        cable4.setPrice(new BigDecimal("279.99"));
        cable4.setImage("/images/EV_Charger_Cable4.png");
        cable4.setProductType(ProductType.ACCESSORY);
        cable4.setTag("ACCESSORY");
        cable4.setPath("/store?filter=accessories");
        cable4.setActive(true);
        cable4.setStockQuantity(60);
        cable4.setAvailableForPurchase(true);
        cable4.setAvailableForReservation(true);
        cable4.setStandardShipping(true);
        cable4.setExpressShipping(true);
        cable4.setStandardShippingCost(new BigDecimal("10.00"));
        cable4.setExpressShippingCost(new BigDecimal("25.00"));
        cable4.setFeatures("[\"Compact design\", \"Lightweight\", \"Portable\", \"3m length\", \"Easy storage\"]");
        productRepository.save(cable4);

        System.out.println("Sample products initialized successfully!");
    }

    private void initializeAdminUser() {
        String email = "admin@horizopenergy.com";
        
        // Use existsByEmail to avoid IncorrectResultSizeDataAccessException
        if (userRepository.existsByEmail(email)) {
            System.out.println("Admin user already exists!");
            return;
        }

        // Create admin user
        User adminUser = new User();
        adminUser.setFirstName("Admin");
        adminUser.setLastName("User");
        adminUser.setEmail(email);
        adminUser.setPassword("admin123"); // Will be encoded by UserService
        adminUser.setCompanyName("Horizop Energy");
        adminUser.setRole(Role.ADMIN);
        adminUser.setEmailVerified(true); // Auto-verify admin user

        // Register the admin user
        userService.registerUser(adminUser);
        
        System.out.println("Admin user initialized successfully!");
        System.out.println("Email: " + email);
        System.out.println("Password: admin123");
    }
} 