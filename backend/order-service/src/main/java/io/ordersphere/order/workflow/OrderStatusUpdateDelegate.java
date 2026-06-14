package io.ordersphere.order.workflow;

import io.ordersphere.order.domain.Order;
import io.ordersphere.order.domain.OrderStatus;
import io.ordersphere.order.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.camunda.bpm.engine.delegate.DelegateExecution;
import org.camunda.bpm.engine.delegate.JavaDelegate;
import org.springframework.stereotype.Component;

@Slf4j
@Component("orderStatusUpdateDelegate")
@RequiredArgsConstructor
public class OrderStatusUpdateDelegate implements JavaDelegate {

    private final OrderRepository orderRepository;

    @Override
    public void execute(DelegateExecution execution) throws Exception {
        Long orderId = ((Number) execution.getVariable("orderId")).longValue();
        String statusStr = (String) execution.getVariable("newStatus");
        
        log.info("[OrderService] Order #{} - Setting status to {}...", orderId, statusStr);
        OrderStatus status = OrderStatus.valueOf(statusStr);
        
        orderRepository.findById(orderId).ifPresent(order -> {
            order.setStatus(status);
            
            io.ordersphere.order.domain.OrderLog newLog = io.ordersphere.order.domain.OrderLog.builder()
                    .order(order)
                    .msg("[OrderService] Order #" + orderId + " - Status: " + status)
                    .type(status == OrderStatus.CANCELLED ? "error" : status == OrderStatus.DELIVERED ? "success" : "info")
                    .build();
            order.getLogs().add(newLog);
            
            orderRepository.save(order);
        });

        if (status == OrderStatus.DELIVERED) {
            log.info("[OrderService] Order #{} - Workflow COMPLETE", orderId);
        } else if (status == OrderStatus.CANCELLED) {
            log.warn("[OrderService] Order #{} - Workflow CANCELLED", orderId);
        }
    }
}
