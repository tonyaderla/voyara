package com.voyara;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * 💡 CONCEPT: @SpringBootApplication is the bootstrap entry point.
 * It combines @Configuration, @EnableAutoConfiguration, and @ComponentScan.
 * When this starts, Spring scans all sub-packages (entity, repository, service, controller)
 * and initializes beans automatically.
 */
@SpringBootApplication
public class VoyaraApplication {

    public static void main(String[] args) {
        SpringApplication.run(VoyaraApplication.class, args);
        System.out.println("✨ Voyara Luxury Travel API is running at: http://localhost:8080");
    }
}
