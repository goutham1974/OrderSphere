# OrderSphere — API Low Level Design (LLD) Document

**Project:** OrderSphere Food Order Processing System  
**Version:** 1.0.0  
**Architecture:** 4 Spring Boot Microservices + Camunda BPM + ActiveMQ + React UI  

---

## Service Ports

| Service          | Port | Base URL                    |
|-----------------|------|-----------------------------|
| Order Service   | 8080 | `http://localhost:8080`     |
| Payment Service | 8081 | `http://localhost:8081`     |
| Kitchen Service | 8082 | `http://localhost:8082`     |
| Delivery Service| 8083 | `http://localhost:8083`     |
| React Frontend  | 5173 | `http://localhost:5173`     |

---

## 1. Order Service APIs

### 1.1 Create Order

**POST** `/api/orders`

Creates a new food order, saves to DB with status `PLACED`, publishes event to ActiveMQ `order.created` queue, and triggers Camunda workflow.

**Request Body:**
```json
{
  "customerName": "Goutham",
  "itemName": "Pizza",
  "quantity": 1,
  "amount": 250.00
}
```

**Response — 201 Created:**
```json
{
  "id": 1,
  "customerName": "Goutham",
  "itemName": "Pizza",
  "quantity": 1,
  "amount": 250.00,
  "status": "PLACED",
  "processInstanceId": null,
  "driverName": null,
  "placedAt": "2026-06-09T15:30:00",
  "updatedAt": "2026-06-09T15:30:00"
}
```

**Error Responses:**
| Code | Reason |
|------|--------|
| 400  | Missing required fields (customerName, itemName, amount) |
| 500  | Database error or ActiveMQ connection failed |

---

### 1.2 Get All Orders

**GET** `/api/orders`

Retrieves all orders from the database (used by React Dashboard for live polling every 2s).

**Response — 200 OK:**
```json
[
  {
    "id": 1,
    "customerName": "Goutham",
    "itemName": "Pizza",
    "quantity": 1,
    "amount": 250.00,
    "status": "DELIVERED",
    "driverName": "Rahul K.",
    "placedAt": "2026-06-09T15:30:00",
    "updatedAt": "2026-06-09T15:30:45"
  },
  {
    "id": 2,
    "customerName": "Arjun",
    "itemName": "Biryani",
    "quantity": 2,
    "amount": 700.00,
    "status": "PAYMENT",
    "driverName": null,
    "placedAt": "2026-06-09T15:31:00",
    "updatedAt": "2026-06-09T15:31:05"
  }
]
```

**Error Responses:**
| Code | Reason |
|------|--------|
| 500  | Database connection error |

---

### 1.3 Get Single Order

**GET** `/api/orders/{id}`

Retrieves a specific order by its ID.

**Path Parameters:**
| Param | Type | Description |
|-------|------|-------------|
| id    | Long | Order ID    |

**Response — 200 OK:**
```json
{
  "id": 1,
  "customerName": "Goutham",
  "itemName": "Pizza",
  "quantity": 1,
  "amount": 250.00,
  "status": "DELIVERED",
  "processInstanceId": "5a8b9c7d-xxxx",
  "driverName": "Rahul K.",
  "placedAt": "2026-06-09T15:30:00",
  "updatedAt": "2026-06-09T15:30:45"
}
```

**Error Responses:**
| Code | Reason |
|------|--------|
| 404  | Order not found with given ID |

---

## 2. Payment Service API

### 2.1 Process Payment

**POST** `/api/payments/process`

Processes the payment for an order. Called internally by Camunda `PaymentDelegate` during workflow execution. Simulates 80% success / 20% failure rate. If `customerName` starts with "Fail" → forced failure.

**Request Body:**
```json
{
  "orderId": 1,
  "customerName": "Goutham",
  "item": "Pizza",
  "amount": 250.00
}
```

**Response — 200 OK (Success):**
```json
{
  "orderId": 1,
  "status": "SUCCESS",
  "transactionRef": "TXN-A3F8B21C",
  "message": "Payment processed successfully"
}
```

**Response — 200 OK (Failure):**
```json
{
  "orderId": 1,
  "status": "FAILED",
  "transactionRef": "TXN-D9E1F4A7",
  "message": "Insufficient balance (simulated)"
}
```

> **Note:** Always returns HTTP 200. The `status` field in the body indicates success/failure. Camunda reads the `status` field to decide the gateway routing (SUCCESS → Kitchen, FAILED → Cancel).

**Error Responses:**
| Code | Reason |
|------|--------|
| 500  | Unhandled exception in payment processing |

---

## 3. Kitchen Service API

### 3.1 Prepare Food

**POST** `/api/kitchen/prepare`

Creates a kitchen ticket and simulates food preparation. Called by Camunda `KitchenDelegate` after payment success.

**Request Body:**
```json
{
  "orderId": 1,
  "itemName": "Pizza",
  "quantity": 1
}
```

**Response — 200 OK:**
```json
{
  "orderId": 1,
  "status": "READY",
  "ticketId": 7,
  "prepTimeMs": 1142
}
```

**Error Responses:**
| Code | Reason |
|------|--------|
| 500  | Kitchen service internal error |

---

## 4. Delivery Service API

### 4.1 Assign Delivery

**POST** `/api/delivery/assign`

Assigns a driver and simulates delivery transit. Called by Camunda `DeliveryDelegate` after food is ready.

**Request Body:**
```json
{
  "orderId": 1,
  "itemName": "Pizza",
  "customerName": "Goutham"
}
```

**Response — 200 OK:**
```json
{
  "orderId": 1,
  "status": "DELIVERED",
  "driverName": "Rahul K.",
  "deliveryId": 3,
  "etaMinutes": 22
}
```

**Error Responses:**
| Code | Reason |
|------|--------|
| 500  | Delivery service internal error |

---

## 5. ActiveMQ Message Schema

### Queue: `order.created`

Published by Order Service when an order is placed. Consumed by Order Service's `OrderEventConsumer` to trigger Camunda workflow.

**Message Body (JSON):**
```json
{
  "orderId": 1,
  "customerName": "Goutham",
  "itemName": "Pizza",
  "amount": 250.00,
  "quantity": 1
}
```

---

## 6. Workflow Status Transitions

```
PLACED → [ActiveMQ] → Camunda starts
  └── PaymentDelegate → PAYMENT
        ├── SUCCESS → KitchenDelegate → KITCHEN
        │     └── DeliveryDelegate → DELIVERY
        │           └── StatusUpdate → DELIVERED ✅
        └── FAILED → StatusUpdate → CANCELLED ❌
```

---

## 7. CORS Policy

All services allow `*` origins for development:
```java
@CrossOrigin(origins = "*")
```

For production, restrict to the frontend domain.
