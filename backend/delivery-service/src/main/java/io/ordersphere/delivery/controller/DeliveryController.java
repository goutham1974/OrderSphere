package io.ordersphere.delivery.controller;

import io.ordersphere.delivery.dto.DeliveryRequest;
import io.ordersphere.delivery.dto.DeliveryResponse;
import io.ordersphere.delivery.service.DeliveryService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@Slf4j
@RestController
@RequestMapping("/api/delivery")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class DeliveryController {

    private final DeliveryService deliveryService;

    /**
     * POST /api/delivery/assign
     * Called by Camunda DeliveryDelegate in Order Service (after kitchen ready)
     *
     * Request:  { "orderId": 1, "itemName": "Pizza", "customerName": "Goutham" }
     * Response: { "orderId": 1, "status": "DELIVERED", "driverName": "Rahul K.", "etaMinutes": 22 }
     */
    @PostMapping("/assign")
    public ResponseEntity<DeliveryResponse> assignDelivery(@RequestBody DeliveryRequest request) {
        log.info("[DeliveryService] POST /api/delivery/assign - Order #{}", request.getOrderId());
        DeliveryResponse response = deliveryService.assignDelivery(request);
        return ResponseEntity.ok(response);
    }
}
