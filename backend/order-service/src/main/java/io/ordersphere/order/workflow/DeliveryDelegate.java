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

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Random;

/**
 * Camunda ServiceTask delegate — calls Delivery Service via HTTP REST.
 * Fallback to in-process simulation if service is unavailable.
 */
@Slf4j
@Component("deliveryDelegate")
@RequiredArgsConstructor
public class DeliveryDelegate implements JavaDelegate {

    private final OrderRepository orderRepository;
    private final RestTemplate restTemplate;

    @Value("${services.delivery-url:http://localhost:8083}")
    private String deliveryServiceUrl;

    private static final List<String> DRIVERS = List.of(
            "Rahul K.", "Priya S.", "Amit V.", "Sneha M.", "Kiran B."
    );
    private final Random random = new Random();

    @Override
    @SuppressWarnings("unchecked")
    public void execute(DelegateExecution execution) throws Exception {
        try {
            Long orderId = ((Number) execution.getVariable("orderId")).longValue();
            log.info("[DeliveryService] Order #{} - Assigning courier...", orderId);

            Order order = orderRepository.findById(orderId).orElse(null);
            if (order == null) {
                log.error("[DeliveryService] Order #{} - Not found!", orderId);
                return;
            }

            // Update status to DELIVERY
            order.setStatus(OrderStatus.DELIVERY);
            io.ordersphere.order.domain.OrderLog deliveryLog = io.ordersphere.order.domain.OrderLog.builder()
                    .order(order)
                    .msg("[OrderService] Order #" + orderId + " - Status: DELIVERY")
                    .type("info")
                    .build();
            order.getLogs().add(deliveryLog);
            orderRepository.save(order);

            String assignedDriver;
            try {
                // Call Delivery Service REST API
                Map<String, Object> requestBody = new HashMap<>();
                requestBody.put("orderId", orderId);
                requestBody.put("itemName", order.getItemName());
                requestBody.put("customerName", order.getCustomerName());

                String url = deliveryServiceUrl + "/api/delivery/assign";
                ResponseEntity<Map> response = restTemplate.postForEntity(url, requestBody, Map.class);

                Map<String, Object> responseBody = response.getBody();
                assignedDriver = responseBody != null ? (String) responseBody.get("driverName") : "Unknown Driver";

                log.info("[DeliveryService] Order #{} - Driver {} assigned. DELIVERED", orderId, assignedDriver);

            } catch (Exception e) {
                // Fallback: simulate locally if delivery-service is down
                log.warn("[DeliveryService] Order #{} - Delivery service unreachable, simulating: {}", orderId, e.getMessage());
                assignedDriver = DRIVERS.get(random.nextInt(DRIVERS.size()));

                // Update driver name on order
                order.setDriverName(assignedDriver);
                orderRepository.save(order);

                Thread.sleep(1000);
                log.info("[DeliveryService] Order #{} - Courier drops off. DELIVERED (simulated)", orderId);
            }

            // Store driver name on the order for the dashboard
            order.setDriverName(assignedDriver);
            orderRepository.save(order);
        } catch (Exception fatal) {
            log.error("[DeliveryService] FATAL ERROR IN DELEGATE: ", fatal);
            throw fatal;
        }
    }
}
