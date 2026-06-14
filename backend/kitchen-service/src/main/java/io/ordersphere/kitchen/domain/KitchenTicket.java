package io.ordersphere.kitchen.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "kitchen_tickets")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class KitchenTicket {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "order_id", nullable = false)
    private Long orderId;

    @Column(name = "item_name", nullable = false, length = 200)
    private String itemName;

    @Column(name = "preparation_status", nullable = false, length = 50)
    private String preparationStatus;   // PREPARING | READY

    @Column(name = "prep_time_ms")
    private Long prepTimeMs;

    @CreationTimestamp
    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "ready_at")
    private LocalDateTime readyAt;
}
