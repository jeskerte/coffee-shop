# CoffeeFlow V0 基础版项目

这个仓库是 `CoffeeFlow V0` 的基础版实现，包含一个可直接运行的订单看板前端和一个可本地启动的后端服务，适合作为 workshop 的起始代码库。

## 当前骨架

```text
.
├── backend/                    # Spring Boot API、H2、Flyway
└── frontend/                   # Vue 3 + Vite 看板界面
```

## CoffeeFlow V0 范围

- 前端已具备订单看板基础页面、筛选、卡片展示和本地测试。
- 后端已具备订单列表、详情查询、状态更新接口，并使用 `H2 + JPA + Flyway` 提供本地可运行的数据层。
- V0 不引入登录鉴权、消息队列、缓存、部署编排等复杂基建。

## 最小运行方式

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
mvn spring-boot:run
```

### 校验

```bash
cd frontend && npm run test && npm run check
cd backend && mvn test
```
