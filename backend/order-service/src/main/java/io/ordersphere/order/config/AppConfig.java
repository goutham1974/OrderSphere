package io.ordersphere.order.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.client.RestTemplate;

/**
 * Application-wide beans: PasswordEncoder (BCrypt) and RestTemplate.
 * BCrypt is the industry-standard for password hashing.
 */
@Configuration
public class AppConfig {

    /**
     * BCrypt password encoder — strength 12 (good balance of security vs performance).
     */
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder(12);
    }

    /**
     * RestTemplate — used by Camunda delegates to call satellite microservices.
     * Note: @LoadBalanced would be added here if we needed Eureka resolution
     * for RestTemplate. Currently, delegates call services by direct URL.
     */
    @Bean
    public RestTemplate restTemplate() {
        return new RestTemplate();
    }
}
