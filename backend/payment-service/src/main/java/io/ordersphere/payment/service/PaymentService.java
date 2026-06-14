package io.ordersphere.payment.service;

import io.ordersphere.payment.domain.Payment;
import io.ordersphere.payment.dto.PaymentRequest;
import io.ordersphere.payment.dto.PaymentResponse;
import io.ordersphere.payment.repository.PaymentRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class PaymentService {

    private final PaymentRepository paymentRepository;

    /**
     * Processes payment for an order.
     * 80% success rate. If customerName starts with "Fail" → forced failure.
     */
    @Transactional
    public PaymentResponse processPayment(PaymentRequest request) {
        Long orderId = request.getOrderId();
        log.info("[PaymentService] Order #{} - Processing Payment of ₹{}...", orderId, request.getAmount());

        try {
            Thread.sleep(3000); // Simulated delay for tracking visualization
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }

        // Simulate payment gateway: Fails if order amount exceeds 2000 limit
        boolean success = true;
        String failureReason = null;
        
        if (request.getAmount() != null && request.getAmount().compareTo(new java.math.BigDecimal("2000")) >= 0) {
            success = false;
            failureReason = "Transaction declined: Exceeded card limit of ₹2,000";
        }

        String txnRef = "TXN-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();

        // Save payment record
        Payment payment = Payment.builder()
                .orderId(orderId)
                .paymentStatus(success ? "SUCCESS" : "FAILED")
                .amount(request.getAmount())
                .transactionRef(txnRef)
                .failureReason(failureReason)
                .build();
        paymentRepository.save(payment);

        if (success) {
            log.info("[PaymentService] Order #{} - Payment SUCCESS (txn: {})", orderId, txnRef);
        } else {
            log.warn("[PaymentService] Order #{} - Payment FAILED (reason: {})", orderId, failureReason);
        }

        return PaymentResponse.builder()
                .orderId(orderId)
                .status(success ? "SUCCESS" : "FAILED")
                .transactionRef(txnRef)
                .message(success ? "Payment processed successfully" : failureReason)
                .build();
    }
}
