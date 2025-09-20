package com.horizonenergy.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@SpringBootApplication
public class BackendApplication {
    private static final Logger logger = LoggerFactory.getLogger(BackendApplication.class);

	public static void main(String[] args) {
		try {
			logger.info("Starting HORIZOP ENERGY Backend Application...");
			SpringApplication.run(BackendApplication.class, args);
			logger.info("HORIZOP ENERGY Backend Application started successfully!");
		} catch (Exception e) {
			logger.error("Failed to start HORIZOP ENERGY Backend Application", e);
			System.exit(1);
		}
	}
}
