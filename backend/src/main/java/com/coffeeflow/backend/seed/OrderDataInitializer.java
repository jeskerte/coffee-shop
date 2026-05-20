package com.coffeeflow.backend.seed;

import com.coffeeflow.backend.repository.OrderRepository;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OrderDataInitializer {

    @Bean
    ApplicationRunner seedOrders(OrderRepository orderRepository, OrderSeedDataFactory seedDataFactory) {
        return args -> {
            if (orderRepository.count() == 0) {
                orderRepository.saveAll(seedDataFactory.createSeedOrders());
            }
        };
    }
}
