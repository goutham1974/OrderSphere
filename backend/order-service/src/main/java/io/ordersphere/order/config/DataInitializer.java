package io.ordersphere.order.config;

import io.ordersphere.order.domain.User;
import io.ordersphere.order.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final org.springframework.security.crypto.password.PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.findByUsername("admin").isEmpty()) {
            User admin = User.builder()
                    .username("admin")
                    .password(passwordEncoder.encode("admin123"))
                    .name("Administrator")
                    .role("ADMIN")
                    .build();
            userRepository.save(admin);
            log.info("Admin user created with default credentials: admin / admin123");
        }
        if (userRepository.findByUsername("customer1").isEmpty()) {
            User customer = User.builder()
                    .username("customer1")
                    .password(passwordEncoder.encode("cust123"))
                    .name("Customer One")
                    .role("CUSTOMER")
                    .build();
            userRepository.save(customer);
            log.info("Customer user created with default credentials: customer1 / cust123");
        }
    }
}
