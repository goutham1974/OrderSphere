package io.ordersphere.payment.dto;

import lombok.Data;
import java.math.BigDecimal;

@Data
public class PaymentRequest {
    private Long orderId;
    private String customerName;
    private String item;
    private BigDecimal amount;
}
