package com.coffeeflow.backend.dto;

import java.util.List;

public record OrderListResponse(
        int total,
        List<OrderSummaryResponse> orders) {
}
