package io.ordersphere.order.repository;

import io.ordersphere.order.domain.Order;
import io.ordersphere.order.domain.OrderStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {

    List<Order> findByStatus(OrderStatus status);

    List<Order> findByCustomerName(String customerName);

    @Modifying
    @Query("UPDATE Order o SET o.processInstanceId = :processInstanceId WHERE o.id = :orderId")
    void updateProcessInstanceId(@Param("orderId") Long orderId,
                                 @Param("processInstanceId") String processInstanceId);
}
