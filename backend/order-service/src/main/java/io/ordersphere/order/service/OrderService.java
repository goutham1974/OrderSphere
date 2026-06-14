package io.ordersphere.order.service;

import io.ordersphere.order.domain.Order;
import io.ordersphere.order.domain.OrderStatus;
import io.ordersphere.order.messaging.OrderCreatedEvent;
import io.ordersphere.order.messaging.OrderEventPublisher;
import io.ordersphere.order.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Slf4j
@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final OrderEventPublisher eventPublisher;

    @Transactional
    public Order createOrder(Order order) {
        order.setStatus(OrderStatus.PLACED);
        Order savedOrder = orderRepository.save(order);
        
        io.ordersphere.order.domain.OrderLog firstLog = io.ordersphere.order.domain.OrderLog.builder()
                .order(savedOrder)
                .msg("[OrderService] Order #" + savedOrder.getId() + " - Status: PLACED")
                .type("info")
                .build();
        savedOrder.getLogs().add(firstLog);
        savedOrder = orderRepository.save(savedOrder);
        
        log.info("[OrderService] Order #{} - Placed. Status: PLACED", savedOrder.getId());

        // Publish to ActiveMQ
        OrderCreatedEvent event = OrderCreatedEvent.builder()
                .orderId(savedOrder.getId())
                .customerName(savedOrder.getCustomerName())
                .itemName(savedOrder.getItemName())
                .amount(savedOrder.getAmount())
                .quantity(savedOrder.getQuantity())
                .build();
        
        eventPublisher.publishOrderCreated(event);
        return savedOrder;
    }

    public List<Order> getAllOrders(String customerName) {
        if (customerName != null && !customerName.isBlank()) {
            return orderRepository.findByCustomerName(customerName);
        }
        return orderRepository.findAll();
    }

    public Optional<Order> getOrderById(Long id) {
        return orderRepository.findById(id);
    }

    @Transactional
    public void deleteOrders() {
        log.info("[OrderService] Flushing all orders from database...");
        orderRepository.deleteAll();
    }

    @Transactional
    public void addOrderLog(Long orderId, String message, String type) {
        orderRepository.findById(orderId).ifPresent(order -> {
            io.ordersphere.order.domain.OrderLog orderLog = io.ordersphere.order.domain.OrderLog.builder()
                    .order(order)
                    .msg(message)
                    .type(type)
                    .build();
            order.getLogs().add(orderLog);
            orderRepository.save(order);
        });
    }
}
