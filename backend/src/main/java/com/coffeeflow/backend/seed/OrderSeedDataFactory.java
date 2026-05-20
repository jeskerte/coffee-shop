package com.coffeeflow.backend.seed;

import com.coffeeflow.backend.model.Order;
import com.coffeeflow.backend.model.OrderStatus;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.stereotype.Component;

@Component
public class OrderSeedDataFactory {
    private static final int SEED_ORDER_COUNT = 12;

    public List<Order> createSeedOrders() {
        LocalDateTime now = LocalDateTime.now();

        return List.of(
                order(
                        "CF-1001",
                        "国贸店",
                        "Alice",
                        "燕麦拿铁",
                        "大杯",
                        1,
                        OrderStatus.NEW,
                        now.minusMinutes(4),
                        now.plusMinutes(6),
                        List.of("燕麦拿铁"),
                        "先做燕麦拿铁"),
                order(
                        "CF-1002",
                        "望京店",
                        "Bob",
                        "美式",
                        "中杯",
                        2,
                        OrderStatus.IN_PROGRESS,
                        now.minusMinutes(12),
                        now.minusMinutes(1),
                        List.of("美式", "美式"),
                        "柜台自取"),
                order(
                        "CF-1003",
                        "国贸店",
                        "Cindy",
                        "抹茶拿铁",
                        "小杯",
                        1,
                        OrderStatus.READY,
                        now.minusMinutes(18),
                        now.minusMinutes(8),
                        List.of("抹茶拿铁"),
                        "联系骑手取单"),
                order(
                        "CF-1004",
                        "中关村店",
                        "David",
                        "冷萃",
                        "大杯",
                        3,
                        OrderStatus.COMPLETED,
                        now.minusMinutes(35),
                        now.minusMinutes(20),
                        List.of("冷萃", "冷萃", "冷萃"),
                        "已完成"),
                order(
                        "CF-1005",
                        "三里屯店",
                        "Ella",
                        "澳白",
                        "中杯",
                        1,
                        OrderStatus.NEW,
                        now.minusMinutes(2),
                        now.plusMinutes(7),
                        List.of("澳白"),
                        "少冰，先出杯"),
                order(
                        "CF-1006",
                        "望京店",
                        "Frank",
                        "摩卡",
                        "大杯",
                        2,
                        OrderStatus.IN_PROGRESS,
                        now.minusMinutes(9),
                        now.plusMinutes(3),
                        List.of("摩卡", "摩卡"),
                        "一杯去奶油"),
                order(
                        "CF-1007",
                        "中关村店",
                        "Grace",
                        "卡布奇诺",
                        "小杯",
                        1,
                        OrderStatus.READY,
                        now.minusMinutes(14),
                        now.minusMinutes(4),
                        List.of("卡布奇诺"),
                        "吧台待取"),
                order(
                        "CF-1008",
                        "国贸店",
                        "Henry",
                        "浓缩",
                        "小杯",
                        2,
                        OrderStatus.COMPLETED,
                        now.minusMinutes(26),
                        now.minusMinutes(15),
                        List.of("浓缩", "浓缩"),
                        "堂食已取走"),
                order(
                        "CF-1009",
                        "三里屯店",
                        "Ivy",
                        "脏脏咖啡",
                        "中杯",
                        1,
                        OrderStatus.CANCELLED,
                        now.minusMinutes(21),
                        now.minusMinutes(10),
                        List.of("脏脏咖啡"),
                        "用户取消订单"),
                order(
                        "CF-1010",
                        "朝阳大悦城店",
                        "Jason",
                        "焦糖玛奇朵",
                        "大杯",
                        2,
                        OrderStatus.NEW,
                        now.minusMinutes(6),
                        now.plusMinutes(8),
                        List.of("焦糖玛奇朵", "焦糖玛奇朵"),
                        "双杯不同糖度"),
                order(
                        "CF-1011",
                        "望京店",
                        "Kelly",
                        "冰拿铁",
                        "大杯",
                        1,
                        OrderStatus.IN_PROGRESS,
                        now.minusMinutes(16),
                        now.minusMinutes(2),
                        List.of("冰拿铁"),
                        "加一份浓缩"),
                order(
                        "CF-1012",
                        "中关村店",
                        "Leo",
                        "橙C美式",
                        "中杯",
                        3,
                        OrderStatus.READY,
                        now.minusMinutes(11),
                        now.plusMinutes(1),
                        List.of("橙C美式", "橙C美式", "橙C美式"),
                        "拼单一起打包"));
    }

    public int getSeedOrderCount() {
        return SEED_ORDER_COUNT;
    }

    public String getProductCode(Order order) {
        return switch (order.getDrinkName()) {
            case "燕麦拿铁" -> "CF-BEV-001";
            case "美式" -> "CF-BEV-002";
            case "抹茶拿铁" -> "CF-BEV-003";
            case "冷萃" -> "CF-BEV-004";
            case "澳白" -> "CF-BEV-005";
            case "摩卡" -> "CF-BEV-006";
            case "卡布奇诺" -> "CF-BEV-007";
            case "浓缩" -> "CF-BEV-008";
            case "脏脏咖啡" -> "CF-BEV-009";
            case "焦糖玛奇朵" -> "CF-BEV-010";
            case "冰拿铁" -> "CF-BEV-011";
            case "橙C美式" -> "CF-BEV-012";
            default -> "CF-BEV-000";
        };
    }

    private Order order(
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
        return new Order(
                id,
                storeName,
                customerName,
                drinkName,
                size,
                quantity,
                status,
                createdAt,
                estimatedReadyAt,
                items,
                note);
    }
}
