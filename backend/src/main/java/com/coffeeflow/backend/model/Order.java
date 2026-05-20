package com.coffeeflow.backend.model;

import com.coffeeflow.backend.persistence.StringListConverter;
import jakarta.persistence.Column;
import jakarta.persistence.Convert;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "orders")
public class Order {
    @Id
    @Column(nullable = false, length = 32)
    private String id;

    @Column(nullable = false, length = 64)
    private String storeName;

    @Column(nullable = false, length = 64)
    private String customerName;

    @Column(nullable = false, length = 64)
    private String drinkName;

    @Column(nullable = false, length = 16)
    private String size;

    @Column(nullable = false)
    private int quantity;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 24)
    private OrderStatus status;

    @Column(nullable = false)
    private LocalDateTime createdAt;

    @Column(nullable = false)
    private LocalDateTime estimatedReadyAt;

    @Convert(converter = StringListConverter.class)
    @Column(nullable = false, length = 255)
    private List<String> items = new ArrayList<>();

    @Column(nullable = false, length = 255)
    private String note;

    protected Order() {
    }

    public Order(
            String id,
            String storeName,
            String customerName,
            String drinkName,
            String size,
            int quantity,
            OrderStatus status,
            LocalDateTime createdAt,
            LocalDateTime estimatedReadyAt,
            List<String> items,
            String note) {
        this.id = id;
        this.storeName = storeName;
        this.customerName = customerName;
        this.drinkName = drinkName;
        this.size = size;
        this.quantity = quantity;
        this.status = status;
        this.createdAt = createdAt;
        this.estimatedReadyAt = estimatedReadyAt;
        setItems(items);
        this.note = note;
    }

    public String getId() {
        return id;
    }

    public String getCustomerName() {
        return customerName;
    }

    public String getStoreName() {
        return storeName;
    }

    public String getDrinkName() {
        return drinkName;
    }

    public String getSize() {
        return size;
    }

    public int getQuantity() {
        return quantity;
    }

    public OrderStatus getStatus() {
        return status;
    }

    public void setStatus(OrderStatus status) {
        this.status = status;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getEstimatedReadyAt() {
        return estimatedReadyAt;
    }

    public List<String> getItems() {
        return List.copyOf(items);
    }

    public void setItems(List<String> items) {
        this.items = new ArrayList<>(items);
    }

    public String getNote() {
        return note;
    }
}
