package com.coffeeflow.backend.dto;

import java.time.LocalDateTime;
import java.util.List;

public record OrderSummaryResponse(
        String id,
        String storeName,
        String customerName,
        String productCode,
        String drinkName,
        List<String> items,
        int quantity,
        String status,
        LocalDateTime createdAt,
        LocalDateTime estimatedReadyAt,
        String note) {
}
