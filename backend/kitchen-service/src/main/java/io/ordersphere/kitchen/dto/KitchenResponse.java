package io.ordersphere.kitchen.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class KitchenResponse {
    private Long orderId;
    private String status;       // READY
    private Long ticketId;
    private long prepTimeMs;
}
