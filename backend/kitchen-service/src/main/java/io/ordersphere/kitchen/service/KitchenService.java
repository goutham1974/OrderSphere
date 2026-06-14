package io.ordersphere.kitchen.service;

import io.ordersphere.kitchen.domain.KitchenTicket;
import io.ordersphere.kitchen.dto.KitchenRequest;
import io.ordersphere.kitchen.dto.KitchenResponse;
import io.ordersphere.kitchen.repository.KitchenTicketRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Slf4j
@Service
@RequiredArgsConstructor
public class KitchenService {

    private final KitchenTicketRepository kitchenTicketRepository;

    @Transactional
    public KitchenResponse prepareFood(KitchenRequest request) {
        Long orderId = request.getOrderId();
        String itemName = request.getItemName() != null ? request.getItemName() : "Food";
        int quantity = request.getQuantity() != null ? request.getQuantity() : 1;

        log.info("[KitchenService] Order #{} - Kitchen ticket created. Preparing {} x{}...",
                orderId, itemName, quantity);

        // Save ticket with PREPARING status
        KitchenTicket ticket = KitchenTicket.builder()
                .orderId(orderId)
                .itemName(itemName)
                .preparationStatus("PREPARING")
                .build();
        ticket = kitchenTicketRepository.save(ticket);

        // Simulate kitchen prep time (800ms - 1.5s)
        long prepMs = 800 + (long) (Math.random() * 700);
        try {
            Thread.sleep(prepMs);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }

        // Update ticket to READY
        try {
            Thread.sleep(5000); // Simulated 5s delay for tracking visualization
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }

        ticket.setPreparationStatus("READY");
        ticket.setPrepTimeMs(prepMs);
        ticket.setReadyAt(LocalDateTime.now());
        kitchenTicketRepository.save(ticket);

        log.info("[KitchenService] Order #{} - Food READY 🍽️ (prep: {}ms)", orderId, prepMs);

        return KitchenResponse.builder()
                .orderId(orderId)
                .status("READY")
                .ticketId(ticket.getId())
                .prepTimeMs(prepMs)
                .build();
    }
}
