package io.ordersphere.order.messaging;

import io.ordersphere.order.config.ActiveMQConfig;
import io.ordersphere.order.domain.Order;
import io.ordersphere.order.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.camunda.bpm.engine.RuntimeService;
import org.camunda.bpm.engine.runtime.ProcessInstance;
import org.springframework.jms.annotation.JmsListener;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.Map;

@Slf4j
@Service
@RequiredArgsConstructor
public class OrderEventConsumer {

    private final RuntimeService runtimeService;
    private final OrderRepository orderRepository;

    @JmsListener(destination = ActiveMQConfig.ORDER_CREATED_QUEUE)
    @Transactional
    public void consumeOrderCreated(OrderCreatedEvent event) {
        log.info("[OrderService] Order #{} - Consumed event from ActiveMQ. Triggering Camunda process...", event.getOrderId());

        Order order = orderRepository.findById(event.getOrderId()).orElse(null);
        if (order == null) {
            log.error("[OrderService] Order #{} - Not found in database!", event.getOrderId());
            return;
        }

        // Setup process variables
        Map<String, Object> variables = new HashMap<>();
        variables.put("orderId", event.getOrderId());
        variables.put("customerName", event.getCustomerName());
        variables.put("itemName", event.getItemName());
        variables.put("amount", event.getAmount());
        variables.put("quantity", event.getQuantity());

        // Start process instance
        ProcessInstance instance = runtimeService.startProcessInstanceByKey("orderFulfillmentProcess", String.valueOf(event.getOrderId()), variables);
        
        // Update order with process instance id
        order.setProcessInstanceId(instance.getId());
        orderRepository.save(order);
        log.info("[OrderService] Order #{} - Camunda Workflow started. Instance ID: {}", event.getOrderId(), instance.getId());
    }
}
