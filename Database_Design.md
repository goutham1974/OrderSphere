# OrderSphere — Database Design Document

**Project:** OrderSphere Food Order Processing System  
**Version:** 1.0.0  
**Database:** MySQL 8.0 (H2 in-memory for local development)  
**ORM:** Spring Data JPA / Hibernate  

---

## Database: `ordersphere`

All 4 microservices share the same logical database but own their respective tables. Each service manages its table schema via `spring.jpa.hibernate.ddl-auto: update`.

---

## Tables

### 1. `orders` — Owned by Order Service (port 8080)

Stores the master record for each food order placed through the system.

```sql
CREATE TABLE orders (
    id                  BIGINT          PRIMARY KEY AUTO_INCREMENT,
    customer_name       VARCHAR(120)    NOT NULL,
    item_name           VARCHAR(200)    NOT NULL,
    quantity            INT             NOT NULL DEFAULT 1,
    amount              DECIMAL(10,2)   NOT NULL,
    status              VARCHAR(30)     NOT NULL DEFAULT 'PLACED',
    process_instance_id VARCHAR(100),
    driver_name         VARCHAR(100),
    placed_at           TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at          TIMESTAMP       ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_order_status (status, placed_at)
);
```

**Status values:** `PLACED | PAYMENT | KITCHEN | DELIVERY | DELIVERED | CANCELLED`

| Column              | Type           | Description                                  |
|---------------------|----------------|----------------------------------------------|
| `id`                | BIGINT (PK)    | Auto-increment primary key                   |
| `customer_name`     | VARCHAR(120)   | Customer's name                              |
| `item_name`         | VARCHAR(200)   | Food item ordered                            |
| `quantity`          | INT            | Number of items                              |
| `amount`            | DECIMAL(10,2)  | Total order amount in ₹                      |
| `status`            | VARCHAR(30)    | Current order status (workflow stage)        |
| `process_instance_id` | VARCHAR(100) | Camunda BPM process instance ID             |
| `driver_name`       | VARCHAR(100)   | Assigned delivery driver (set at delivery)   |
| `placed_at`         | TIMESTAMP      | Order creation timestamp                     |
| `updated_at`        | TIMESTAMP      | Last status update timestamp                 |

---

### 2. `payments` — Owned by Payment Service (port 8081)

Records every payment attempt made for an order.

```sql
CREATE TABLE payments (
    id              BIGINT          PRIMARY KEY AUTO_INCREMENT,
    order_id        BIGINT          NOT NULL,
    payment_status  VARCHAR(50)     NOT NULL,
    amount          DECIMAL(10,2),
    transaction_ref VARCHAR(100),
    failure_reason  VARCHAR(255),
    payment_time    TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

**Status values:** `SUCCESS | FAILED`

| Column            | Type          | Description                                   |
|-------------------|---------------|-----------------------------------------------|
| `id`              | BIGINT (PK)   | Auto-increment primary key                    |
| `order_id`        | BIGINT (FK)   | References `orders.id`                        |
| `payment_status`  | VARCHAR(50)   | `SUCCESS` or `FAILED`                         |
| `amount`          | DECIMAL(10,2) | Amount charged                                |
| `transaction_ref` | VARCHAR(100)  | Mock transaction reference (e.g., TXN-A3F8B21C) |
| `failure_reason`  | VARCHAR(255)  | Reason for failure (null on success)          |
| `payment_time`    | TIMESTAMP     | Payment processing timestamp                  |

---

### 3. `kitchen_tickets` — Owned by Kitchen Service (port 8082)

Tracks food preparation for each order.

```sql
CREATE TABLE kitchen_tickets (
    id                  BIGINT          PRIMARY KEY AUTO_INCREMENT,
    order_id            BIGINT          NOT NULL,
    item_name           VARCHAR(200)    NOT NULL,
    preparation_status  VARCHAR(50)     NOT NULL DEFAULT 'PREPARING',
    prep_time_ms        BIGINT,
    created_at          TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    ready_at            TIMESTAMP
);
```

**Status values:** `PREPARING | READY`

| Column               | Type          | Description                               |
|----------------------|---------------|-------------------------------------------|
| `id`                 | BIGINT (PK)   | Auto-increment primary key                |
| `order_id`           | BIGINT (FK)   | References `orders.id`                    |
| `item_name`          | VARCHAR(200)  | Name of the food item being prepared      |
| `preparation_status` | VARCHAR(50)   | `PREPARING` → `READY`                     |
| `prep_time_ms`       | BIGINT        | Actual preparation time in milliseconds   |
| `created_at`         | TIMESTAMP     | Ticket creation timestamp                 |
| `ready_at`           | TIMESTAMP     | Food ready timestamp                      |

---

### 4. `deliveries` — Owned by Delivery Service (port 8083)

Records delivery assignments and completion.

```sql
CREATE TABLE deliveries (
    id              BIGINT          PRIMARY KEY AUTO_INCREMENT,
    order_id        BIGINT          NOT NULL,
    driver_name     VARCHAR(100)    NOT NULL,
    delivery_status VARCHAR(50)     NOT NULL DEFAULT 'OUT_FOR_DELIVERY',
    eta_minutes     INT,
    assigned_at     TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    delivered_at    TIMESTAMP
);
```

**Status values:** `OUT_FOR_DELIVERY | DELIVERED`

| Column            | Type          | Description                               |
|-------------------|---------------|-------------------------------------------|
| `id`              | BIGINT (PK)   | Auto-increment primary key                |
| `order_id`        | BIGINT (FK)   | References `orders.id`                    |
| `driver_name`     | VARCHAR(100)  | Assigned driver's name (round-robin)      |
| `delivery_status` | VARCHAR(50)   | `OUT_FOR_DELIVERY` → `DELIVERED`          |
| `eta_minutes`     | INT           | Estimated delivery time in minutes        |
| `assigned_at`     | TIMESTAMP     | Driver assignment timestamp               |
| `delivered_at`    | TIMESTAMP     | Delivery completion timestamp             |

---

## ER Diagram

```mermaid
erDiagram
    ORDERS {
        BIGINT id PK
        VARCHAR customer_name
        VARCHAR item_name
        INT quantity
        DECIMAL amount
        VARCHAR status
        VARCHAR process_instance_id
        VARCHAR driver_name
        TIMESTAMP placed_at
        TIMESTAMP updated_at
    }

    PAYMENTS {
        BIGINT id PK
        BIGINT order_id FK
        VARCHAR payment_status
        DECIMAL amount
        VARCHAR transaction_ref
        VARCHAR failure_reason
        TIMESTAMP payment_time
    }

    KITCHEN_TICKETS {
        BIGINT id PK
        BIGINT order_id FK
        VARCHAR item_name
        VARCHAR preparation_status
        BIGINT prep_time_ms
        TIMESTAMP created_at
        TIMESTAMP ready_at
    }

    DELIVERIES {
        BIGINT id PK
        BIGINT order_id FK
        VARCHAR driver_name
        VARCHAR delivery_status
        INT eta_minutes
        TIMESTAMP assigned_at
        TIMESTAMP delivered_at
    }

    ORDERS ||--o{ PAYMENTS : "has"
    ORDERS ||--o{ KITCHEN_TICKETS : "has"
    ORDERS ||--o{ DELIVERIES : "has"
```

---

## Relationships

| Relationship | Type | Description |
|---|---|---|
| `orders` ↔ `payments` | One-to-Many | One order can have multiple payment attempts |
| `orders` ↔ `kitchen_tickets` | One-to-One (typically) | One kitchen ticket per successful payment |
| `orders` ↔ `deliveries` | One-to-One (typically) | One delivery per prepared food |

> Note: Foreign key constraints are not enforced at the DB level (each service owns its table). `order_id` is a logical reference maintained by the application layer via Camunda workflow variables.

---

## Sample Data Flow

After one successful order:

**orders:**
```
id=1, customer_name="Goutham", item_name="Pizza", amount=250.00, status="DELIVERED"
```

**payments:**
```
id=1, order_id=1, payment_status="SUCCESS", amount=250.00, transaction_ref="TXN-A3F8B21C"
```

**kitchen_tickets:**
```
id=1, order_id=1, preparation_status="READY", item_name="Pizza", prep_time_ms=1142
```

**deliveries:**
```
id=1, order_id=1, driver_name="Rahul K.", delivery_status="DELIVERED", eta_minutes=22
```
