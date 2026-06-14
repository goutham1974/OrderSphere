package io.ordersphere.order.dto;

import lombok.Data;

@Data
public class AuthRequest {
    private String username;
    private String password;
    private String name; // Only used for registration
    private String email;
    private String phone;
}
