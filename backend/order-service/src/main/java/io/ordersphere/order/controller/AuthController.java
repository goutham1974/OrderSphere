package io.ordersphere.order.controller;

import io.ordersphere.order.domain.User;
import io.ordersphere.order.dto.AuthRequest;
import io.ordersphere.order.dto.AuthResponse;
import io.ordersphere.order.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

/**
 * Auth endpoints — /api/auth/login and /api/auth/register.
 * CORS is now handled centrally by the API Gateway.
 * Passwords are hashed with BCrypt (strength 12).
 */
@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@RequestBody AuthRequest request) {
        if (userRepository.findByUsername(request.getUsername()).isPresent()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(AuthResponse.builder().message("Username already exists").build());
        }

        User user = User.builder()
                .username(request.getUsername())
                // Hash password with BCrypt before persisting
                .password(passwordEncoder.encode(request.getPassword()))
                .name(request.getName())
                .email(request.getEmail())
                .phone(request.getPhone())
                .role("CUSTOMER")
                .build();

        userRepository.save(user);

        return ResponseEntity.ok(AuthResponse.builder()
                .username(user.getUsername())
                .name(user.getName())
                .role(user.getRole())
                .message("Registration successful")
                .build());
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody AuthRequest request) {
        Optional<User> userOpt = userRepository.findByUsername(request.getUsername());

        if (userOpt.isPresent()) {
            User user = userOpt.get();
            // Use BCrypt matches() instead of plain equals()
            if (passwordEncoder.matches(request.getPassword(), user.getPassword())) {
                return ResponseEntity.ok(AuthResponse.builder()
                        .username(user.getUsername())
                        .name(user.getName())
                        .role(user.getRole())
                        .message("Login successful")
                        .build());
            }
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(AuthResponse.builder().message("Invalid credentials").build());
    }
}
