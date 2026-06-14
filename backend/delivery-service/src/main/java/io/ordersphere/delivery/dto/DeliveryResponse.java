package io.ordersphere.delivery.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DeliveryResponse {
    private Long orderId;
    private String status;        // DELIVERED
    private String driverName;
    private Long deliveryId;
    private int etaMinutes;
}
