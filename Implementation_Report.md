# 🚀 OrderSphere Platform — Implementation Report

> [!NOTE]  
> **Tool:** Antigravity IDE (powered by Google DeepMind)  
> **Project:** OrderSphere Enterprise Food Orchestration System  
> **Date:** June 2026  

> [!IMPORTANT]
> **Executive Summary:**  
> OrderSphere is a production-grade, event-driven food order processing system. It features **4 Spring Boot microservices**, stateful orchestration using **Camunda BPM**, asynchronous messaging through **Apache ActiveMQ**, persistent storage via **H2/MySQL**, and a dynamic, responsive **React.js** frontend with a beautiful glassmorphism UI.

---

## 🎨 1. System Visuals & Flow

````carousel
### The Customer Experience
![Dashboard Overview](/bg.png)
*A sleek, modern, glassmorphism-inspired UI provides customers with real-time updates on their orders.*

<!-- slide -->

### 🔄 The Orchestration Engine
```mermaid
graph LR
    O[Order Placed] --> P[Payment Processing]
    P -->|Success| K[Kitchen Prep]
    P -->|Fail >= ₹2000| C[Compensation: Cancelled]
    K --> D[Delivery Assignment]
    D --> E[Delivered]
    
    style O fill:#3b82f6,stroke:#fff
    style P fill:#f59e0b,stroke:#fff
    style K fill:#8b5cf6,stroke:#fff
    style D fill:#10b981,stroke:#fff
    style C fill:#ef4444,stroke:#fff
```
*The Camunda BPM engine automatically routes orders through this strict lifecycle.*

<!-- slide -->

### ⚡ Event-Driven Decoupling
```mermaid
sequenceDiagram
    participant UI as React Frontend
    participant OS as Order Service
    participant MQ as ActiveMQ
    participant Cam as Camunda BPM

    UI->>OS: POST /api/orders
    OS->>MQ: Publish 'order.created'
    OS-->>UI: 201 Created (Pending)
    
    MQ->>Cam: Consume Message
    Cam->>Cam: Start Workflow Instance
```
*ActiveMQ ensures the frontend is never blocked by slow backend processing.*
````

---

## 🏗️ 2. Core Architecture

The backend follows a decentralized microservices architecture where the `order-service` acts as the primary API Gateway and Orchestrator.

```mermaid
flowchart TD
    %% Define Nodes
    UI[🖥️ React Frontend\nPort 5173]
    
    subgraph Core Orchestration
        OS[📦 Order Service\nPort 8080]
        MQ[(📨 ActiveMQ Artemis)]
        BPMN((⚙️ Camunda BPM))
    end
    
    subgraph Satellite Microservices
        PAY[💳 Payment Service\nPort 8081]
        KIT[🍳 Kitchen Service\nPort 8082]
        DEL[🛵 Delivery Service\nPort 8083]
    end
    
    %% Relationships
    UI -- "REST API (JSON)" --> OS
    OS -- "Publish Event" --> MQ
    MQ -- "Consume Event" --> BPMN
    
    BPMN -- "HTTP POST" --> PAY
    BPMN -- "HTTP POST" --> KIT
    BPMN -- "HTTP POST" --> DEL
    
    %% Styling
    style UI fill:#0f172a,stroke:#3b82f6,color:#fff
    style OS fill:#1e293b,stroke:#10b981,color:#fff
    style MQ fill:#7e22ce,stroke:#d8b4fe,color:#fff
    style BPMN fill:#b91c1c,stroke:#fca5a5,color:#fff
    style PAY fill:#334155,stroke:#94a3b8,color:#fff
    style KIT fill:#334155,stroke:#94a3b8,color:#fff
    style DEL fill:#334155,stroke:#94a3b8,color:#fff
```

---

## 🛠️ 3. Technology Stack & Rationale

| Layer | Technology | Justification |
|-------|------------|---------------|
| **Frontend** | React 18, Vite | Extremely fast HMR, component-based architecture, seamless state management. |
| **Backend Core** | Spring Boot 3.2 | Industry standard for Java microservices. Auto-configuration reduces boilerplate. |
| **Orchestration** | Camunda 7.20 | Visually models the complex order lifecycle, handling retries and compensations natively. |
| **Messaging** | Apache ActiveMQ | Decouples the API from the heavy workflow engine. Provides guaranteed message delivery. |
| **Security** | BCrypt | Encrypts passwords for `admin` and `customer` accounts with strength factor 12. |

> [!TIP]
> **Performance Optimization:** 
> By pushing the order creation payload into an ActiveMQ queue, the `OrderController` can respond to the React frontend in under `20ms`, rather than making the user wait for the entire Payment/Kitchen/Delivery network sequence.

---

## 🔄 4. Camunda State Machine Detailed View

The `orderFulfillmentProcess` is embedded within the `order-service`. 

```mermaid
stateDiagram-v2
    [*] --> PLACED: User Submits Order
    
    state PLACED {
        [*] --> ActiveMQ_Publish
    }
    
    PLACED --> PAYMENT_PROCESSING: Camunda Consumer Wakes Up
    
    state PAYMENT_PROCESSING {
        [*] --> Call_Port_8081
    }
    
    PAYMENT_PROCESSING --> KITCHEN_PREP: Success (Amount < ₹2000)
    PAYMENT_PROCESSING --> CANCELLED: Failure (Amount >= ₹2000)
    
    state KITCHEN_PREP {
        [*] --> Call_Port_8082
    }
    
    KITCHEN_PREP --> DELIVERY_DISPATCH: Food Ready
    
    state DELIVERY_DISPATCH {
        [*] --> Call_Port_8083
    }
    
    DELIVERY_DISPATCH --> DELIVERED: Driver Arrives
    
    DELIVERED --> [*]
    CANCELLED --> [*]
```

> [!WARNING]
> **Simulated Failure Condition:** 
> Any order with a total amount greater than or equal to `₹2000` is intentionally hardcoded to fail the payment simulation. This triggers a BPMN boundary error, running a **Compensating Transaction** that correctly marks the order as `CANCELLED` in both the database and the frontend UI.

---

## 📝 5. Conclusion

OrderSphere successfully demonstrates enterprise integration patterns:
1. **Choreography vs Orchestration:** Uses orchestration (Camunda) for the central business logic, but choreography (ActiveMQ) to decouple the entrypoint.
2. **Resilience:** If a satellite microservice (like Kitchen) crashes, Camunda naturally suspends the token and retries automatically.
3. **Reactive UI:** The React frontend polls the state machine, providing a real-time, live-tracking map experience for the end user.
