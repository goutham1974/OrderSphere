package io.ordersphere.order.messaging;

import io.ordersphere.order.config.ActiveMQConfig;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.jms.core.JmsTemplate;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class OrderEventPublisher {

    private final JmsTemplate jmsTemplate;

    public void publishOrderCreated(OrderCreatedEvent event) {
        log.info("[OrderService] Order #{} - Publishing event to '{}' queue", event.getOrderId(), ActiveMQConfig.ORDER_CREATED_QUEUE);
        jmsTemplate.convertAndSend(ActiveMQConfig.ORDER_CREATED_QUEUE, event);
    }
}
