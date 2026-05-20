package com.coffeeflow.backend;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.coffeeflow.backend.repository.OrderRepository;
import com.coffeeflow.backend.seed.OrderSeedDataFactory;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
class OrderControllerIntegrationTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private OrderSeedDataFactory seedDataFactory;

    @BeforeEach
    void resetData() {
        orderRepository.deleteAllInBatch();
        orderRepository.saveAll(seedDataFactory.createSeedOrders());
    }

    @Test
    void shouldReturnSeededOrders() throws Exception {
        mockMvc.perform(get("/api/v1/orders"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.total").value(seedDataFactory.getSeedOrderCount()))
                .andExpect(jsonPath("$.orders[0].id").exists())
                .andExpect(jsonPath("$.orders[0].drinkName").value("燕麦拿铁"))
                .andExpect(jsonPath("$.orders[0].productCode").value("CF-BEV-001"));
    }

    @Test
    void shouldUpdateOrderStatus() throws Exception {
        mockMvc.perform(patch("/api/v1/orders/CF-1001/status")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "status": "READY"
                                }
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("CF-1001"))
                .andExpect(jsonPath("$.status").value("READY"));
    }

    @Test
    void shouldReturnOrderDetailTimeline() throws Exception {
        mockMvc.perform(get("/api/v1/orders/CF-1001"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.drinkName").value("燕麦拿铁"))
                .andExpect(jsonPath("$.productCode").value("CF-BEV-001"))
                .andExpect(jsonPath("$.size").value("大杯"))
                .andExpect(jsonPath("$.note").value("先做燕麦拿铁"));
    }
}
