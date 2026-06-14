package io.ordersphere.kitchen.dto;

import lombok.Data;

@Data
public class KitchenRequest {
    private Long orderId;
    private String itemName;
    private Integer quantity;
}
