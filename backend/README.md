# CoffeeFlow Backend

这里是 CoffeeFlow 的后端基础版项目，基于 Spring Boot，为订单看板提供可运行、可交互的 API。

## 当前范围

- 使用 `H2 + JPA + Flyway` 提供最小可控的数据持久层
- 默认启动时自动写入演示订单数据
- 保持轻量，不引入外部数据库、缓存、MQ、鉴权和复杂基础设施

## Run

```bash
mvn spring-boot:run
```

应用启动后可访问 H2 Console：`/h2-console`

## 最小检查

```bash
mvn test
```

## API
- `GET /api/v1/orders`
- `GET /api/v1/orders/{orderId}`
- `GET /api/v1/orders?status=READY`
- `PATCH /api/v1/orders/{orderId}/status`
