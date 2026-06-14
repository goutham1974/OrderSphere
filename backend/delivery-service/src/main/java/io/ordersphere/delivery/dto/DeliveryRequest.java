package io.ordersphere.delivery.dto;

import lombok.Data;

@Data
public class DeliveryRequest {
    private Long orderId;
    private String itemName;
    private String customerName;
}
