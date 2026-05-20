package com.coffeeflow.backend.repository;

import com.coffeeflow.backend.model.Order;
import com.coffeeflow.backend.model.OrderStatus;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepository extends JpaRepository<Order, String> {

    List<Order> findAllByStatus(OrderStatus status);
}
