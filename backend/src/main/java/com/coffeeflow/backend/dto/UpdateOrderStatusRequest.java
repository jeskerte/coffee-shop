package com.coffeeflow.backend.dto;

import com.coffeeflow.backend.model.OrderStatus;

public record UpdateOrderStatusRequest(
        OrderStatus status) {
}
