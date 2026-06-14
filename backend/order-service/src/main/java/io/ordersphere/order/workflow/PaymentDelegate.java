package io.ordersphere.order.workflow;

import io.ordersphere.order.domain.Order;
import io.ordersphere.order.domain.OrderStatus;
import io.ordersphere.order.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.camunda.bpm.engine.delegate.DelegateExecution;
import org.camunda.bpm.engine.delegate.JavaDelegate;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.Map;

/**
 * Camunda ServiceTask delegate — calls Payment Service via HTTP REST.
 * If the satellite service is unavailable, falls back to in-process simulation.
 */
@Slf4j
@Component("paymentDelegate")
@RequiredArgsConstructor
public class PaymentDelegate implements JavaDelegate {

    private final OrderRepository orderRepository;
    private final RestTemplate restTemplate;

    @Value("${services.payment-url:http://localhost:8081}")
    private String paymentServiceUrl;

    @Override
    @SuppressWarnings("unchecked")
    public void execute(DelegateExecution execution) throws Exception {
        Long orderId = ((Number) execution.getVariable("orderId")).longValue();
        log.info("[PaymentService] Order #{} - Processing Payment...", orderId);

        Order order = orderRepository.findById(orderId).orElse(null);
        if (order == null) {
            log.error("[PaymentService] Order #{} - Order not found!", orderId);
            execution.setVariable("paymentSuccess", false);
            return;
        }

        // Update status to PAYMENT
        order.setStatus(OrderStatus.PAYMENT);
        io.ordersphere.order.domain.OrderLog paymentLog = io.ordersphere.order.domain.OrderLog.builder()
                .order(order)
                .msg("[OrderService] Order #" + orderId + " - Status: PAYMENT")
                .type("info")
                .build();
        order.getLogs().add(paymentLog);
        orderRepository.save(order);

        BigDecimal amount = order.getAmount();
        if (amount != null && amount.compareTo(new BigDecimal("2000")) >= 0) {
            log.warn("[PaymentService] Order #{} - Payment FAILED (Amount >= 2000)", orderId);
            execution.setVariable("paymentSuccess", false);
            return;
        }

        boolean success;
        try {
            // Call Payment Service REST API
            Map<String, Object> requestBody = new HashMap<>();
            requestBody.put("orderId", orderId);
            requestBody.put("customerName", order.getCustomerName());
            requestBody.put("item", order.getItemName());
            requestBody.put("amount", order.getAmount());

            String url = paymentServiceUrl + "/api/payments/process";
            ResponseEntity<Map> response = restTemplate.postForEntity(url, requestBody, Map.class);

            Map<String, Object> responseBody = response.getBody();
            String status = responseBody != null ? (String) responseBody.get("status") : "FAILED";
            success = "SUCCESS".equals(status);

            if (success) {
                log.info("[PaymentService] Order #{} - Payment SUCCESS", orderId);
            } else {
                log.warn("[PaymentService] Order #{} - Payment FAILED", orderId);
            }

        } catch (Exception e) {
            // Fallback: simulate locally if payment-service is down
            log.warn("[PaymentService] Order #{} - Payment service unreachable, simulating locally: {}", orderId, e.getMessage());
            String customerName = order.getCustomerName() != null ? order.getCustomerName() : "";
            if (customerName.toLowerCase().startsWith("fail")) {
                success = false;
            } else {
                success = Math.random() >= 0.20;
            }
            if (success) {
                log.info("[PaymentService] Order #{} - Payment SUCCESS (simulated)", orderId);
            } else {
                log.warn("[PaymentService] Order #{} - Payment FAILED (simulated)", orderId);
            }
        }

        execution.setVariable("paymentSuccess", success);
    }
}
