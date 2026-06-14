package io.ordersphere.kitchen.controller;

import io.ordersphere.kitchen.dto.KitchenRequest;
import io.ordersphere.kitchen.dto.KitchenResponse;
import io.ordersphere.kitchen.service.KitchenService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@Slf4j
@RestController
@RequestMapping("/api/kitchen")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class KitchenController {

    private final KitchenService kitchenService;

    /**
     * POST /api/kitchen/prepare
     * Called by Camunda KitchenDelegate in Order Service (after payment success)
     *
     * Request:  { "orderId": 1, "itemName": "Pizza", "quantity": 1 }
     * Response: { "orderId": 1, "status": "READY", "ticketId": 1, "prepTimeMs": 1250 }
     */
    @PostMapping("/prepare")
    public ResponseEntity<KitchenResponse> prepareFood(@RequestBody KitchenRequest request) {
        log.info("[KitchenService] POST /api/kitchen/prepare - Order #{}", request.getOrderId());
        KitchenResponse response = kitchenService.prepareFood(request);
        return ResponseEntity.ok(response);
    }
}
