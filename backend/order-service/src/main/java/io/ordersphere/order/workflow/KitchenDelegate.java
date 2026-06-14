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
import java.util.Map;

/**
 * Camunda ServiceTask delegate — calls Kitchen Service via HTTP REST.
 * Fallback to in-process simulation if service is unavailable.
 */
@Slf4j
@Component("kitchenDelegate")
@RequiredArgsConstructor
public class KitchenDelegate implements JavaDelegate {

    private final OrderRepository orderRepository;
    private final RestTemplate restTemplate;

    @Value("${services.kitchen-url:http://localhost:8082}")
    private String kitchenServiceUrl;

    @Override
    @SuppressWarnings("unchecked")
    public void execute(DelegateExecution execution) throws Exception {
        try {
            Long orderId = ((Number) execution.getVariable("orderId")).longValue();
            log.info("[KitchenService] Order #{} - Kitchen ticket created, preparing food...", orderId);

            Order order = orderRepository.findById(orderId).orElse(null);
            if (order == null) {
                log.error("[KitchenService] Order #{} - Not found!", orderId);
                return;
            }

            // Update status to KITCHEN
            order.setStatus(OrderStatus.KITCHEN);
            io.ordersphere.order.domain.OrderLog kitchenLog = io.ordersphere.order.domain.OrderLog.builder()
                    .order(order)
                    .msg("[OrderService] Order #" + orderId + " - Status: KITCHEN")
                    .type("info")
                    .build();
            order.getLogs().add(kitchenLog);
            orderRepository.save(order);

            try {
                // Call Kitchen Service REST API
                Map<String, Object> requestBody = new HashMap<>();
                requestBody.put("orderId", orderId);
                requestBody.put("itemName", order.getItemName());
                requestBody.put("quantity", order.getQuantity());

                String url = kitchenServiceUrl + "/api/kitchen/prepare";
                ResponseEntity<Map> response = restTemplate.postForEntity(url, requestBody, Map.class);

                Map<String, Object> responseBody = response.getBody();
                String status = responseBody != null ? (String) responseBody.get("status") : "READY";

                log.info("[KitchenService] Order #{} - Food READY (status: {})", orderId, status);

            } catch (Exception e) {
                // Fallback: simulate locally if kitchen-service is down
                log.warn("[KitchenService] Order #{} - Kitchen service unreachable, simulating: {}", orderId, e.getMessage());
                Thread.sleep(800);
                log.info("[KitchenService] Order #{} - Food READY (simulated)", orderId);
            }
        } catch (Exception fatal) {
            log.error("[KitchenService] FATAL ERROR IN DELEGATE: ", fatal);
            throw fatal;
        }
    }
}
