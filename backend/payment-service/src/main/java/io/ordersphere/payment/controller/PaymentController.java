package io.ordersphere.payment.controller;

import io.ordersphere.payment.dto.PaymentRequest;
import io.ordersphere.payment.dto.PaymentResponse;
import io.ordersphere.payment.service.PaymentService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@Slf4j
@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class PaymentController {

    private final PaymentService paymentService;

    /**
     * POST /api/payments/process
     * Called by Camunda PaymentDelegate in Order Service
     *
     * Request:  { "orderId": 1, "customerName": "Goutham", "item": "Pizza", "amount": 250 }
     * Response: { "orderId": 1, "status": "SUCCESS", "transactionRef": "TXN-XXXXXXXX" }
     */
    @PostMapping("/process")
    public ResponseEntity<PaymentResponse> processPayment(@RequestBody PaymentRequest request) {
        log.info("[PaymentService] POST /api/payments/process - Order #{}", request.getOrderId());
        PaymentResponse response = paymentService.processPayment(request);
        return ResponseEntity.ok(response);
    }
}
