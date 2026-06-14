package io.ordersphere.delivery.service;

import io.ordersphere.delivery.domain.Delivery;
import io.ordersphere.delivery.dto.DeliveryRequest;
import io.ordersphere.delivery.dto.DeliveryResponse;
import io.ordersphere.delivery.repository.DeliveryRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.concurrent.atomic.AtomicInteger;

@Slf4j
@Service
@RequiredArgsConstructor
public class DeliveryService {

    private static final List<String> DRIVERS = List.of(
            "Rahul K.", "Priya S.", "Amit V.", "Sneha M.", "Kiran B.",
            "Divya R.", "Suresh P.", "Kavitha N."
    );
    private static final AtomicInteger DRIVER_INDEX = new AtomicInteger(0);

    private final DeliveryRepository deliveryRepository;

    @Transactional
    public DeliveryResponse assignDelivery(DeliveryRequest request) {
        Long orderId = request.getOrderId();

        // Round-robin driver assignment
        String driver = DRIVERS.get(DRIVER_INDEX.getAndIncrement() % DRIVERS.size());
        int eta = 15 + (int) (Math.random() * 25);

        log.info("[DeliveryService] Order #{} - Driver {} assigned. Delivering... (ETA {}min)",
                orderId, driver, eta);

        // Save delivery with OUT_FOR_DELIVERY status
        Delivery delivery = Delivery.builder()
                .orderId(orderId)
                .driverName(driver)
                .deliveryStatus("OUT_FOR_DELIVERY")
                .etaMinutes(eta)
                .build();
        delivery = deliveryRepository.save(delivery);

        // Simulate transit time (1–2.5 seconds)
        long transitMs = 1000 + (long) (Math.random() * 1500);
        try {
            Thread.sleep(transitMs);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }

        // Update to DELIVERED
        try {
            Thread.sleep(4000); // Simulated 4s delay for tracking visualization
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }

        delivery.setDeliveryStatus("DELIVERED");
        delivery.setDeliveredAt(LocalDateTime.now());
        deliveryRepository.save(delivery);

        log.info("[DeliveryService] Order #{} - DELIVERED ✅ by {}", orderId, driver);

        return DeliveryResponse.builder()
                .orderId(orderId)
                .status("DELIVERED")
                .driverName(driver)
                .deliveryId(delivery.getId())
                .etaMinutes(eta)
                .build();
    }
}
