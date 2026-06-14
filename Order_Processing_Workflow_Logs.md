# Order Processing Workflow Logs

The following logs demonstrate the asynchronous message-driven architecture orchestrated by **Camunda** and **ActiveMQ** in the OrderSphere platform. 

These logs represent two distinct scenarios: a successfully processed order, and an order that failed payment validation and triggered a compensating transaction.

---

## 1. Successful Order Flow

```text
2026-06-14 10:20:00 [OrderController] POST /api/orders received. Saving order to DB with status PLACED.
2026-06-14 10:20:01 [OrderEventPublisher] Publishing 'OrderCreatedEvent' for Order #123 to ActiveMQ queue 'order.created'.
2026-06-14 10:20:01 [OrderEventConsumer] Consumed message for Order #123. Starting Camunda Process Instance...
2026-06-14 10:20:02 [PaymentDelegate] Triggered for Order #123. Calling Payment Service...
2026-06-14 10:20:02 [PaymentService] Order #123 - Payment SUCCESS.
2026-06-14 10:20:03 [OrderStatusUpdateDelegate] Setting order #123 status to PAYMENT.
2026-06-14 10:20:03 [KitchenDelegate] Triggered for Order #123. Calling Kitchen Service...
2026-06-14 10:20:03 [OrderStatusUpdateDelegate] Setting order #123 status to KITCHEN.
2026-06-14 10:20:05 [KitchenService] Order #123 - Food READY (status: READY).
2026-06-14 10:20:06 [DeliveryDelegate] Triggered for Order #123. Calling Delivery Service...
2026-06-14 10:20:06 [OrderStatusUpdateDelegate] Setting order #123 status to DELIVERY.
2026-06-14 10:20:10 [DeliveryService] Order #123 - Delivered successfully.
2026-06-14 10:20:11 [OrderStatusUpdateDelegate] Setting order #123 status to DELIVERED.
2026-06-14 10:20:11 [ProcessEngine] Process Instance for Order #123 COMPLETED.
```

---

## 2. Failed Order Flow (Compensating Transaction)

*Scenario: Order total is ≥ ₹2000, triggering a payment failure in the simulation.*

```text
2026-06-14 10:25:00 [OrderController] POST /api/orders received. Saving order to DB with status PLACED.
2026-06-14 10:25:01 [OrderEventPublisher] Publishing 'OrderCreatedEvent' for Order #124 to ActiveMQ queue 'order.created'.
2026-06-14 10:25:01 [OrderEventConsumer] Consumed message for Order #124. Starting Camunda Process Instance...
2026-06-14 10:25:02 [PaymentDelegate] Triggered for Order #124. Calling Payment Service...
2026-06-14 10:25:02 [PaymentService] Order #124 - Payment FAILED (Amount >= 2000).
2026-06-14 10:25:03 [Camunda] BPMN Error caught: PaymentFailed. Triggering compensation.
2026-06-14 10:25:03 [OrderStatusUpdateDelegate] Setting order #124 status to CANCELLED.
2026-06-14 10:25:04 [ProcessEngine] Process Instance for Order #124 TERMINATED.
```
