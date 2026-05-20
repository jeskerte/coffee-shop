import type { CoffeeOrder, OrderDetail, OrderStatus } from '@/types/order'

interface BackendOrderResponse {
  id: string
  storeName: string
  customerName: string
  productCode: string
  drinkName: string
  items: string[]
  quantity: number
  status: string
  createdAt: string
  estimatedReadyAt: string
  note: string
}

interface BackendOrderDetailResponse extends BackendOrderResponse {
  size: string
}

interface BackendOrderListResponse {
  orders: BackendOrderResponse[]
}

const frontendToBackendStatusMap: Record<OrderStatus, string> = {
  pending: 'NEW',
  brewing: 'IN_PROGRESS',
  ready: 'READY',
  done: 'COMPLETED',
}

function backendToFrontendStatus(status: string): OrderStatus {
  switch (status) {
    case 'NEW':
      return 'pending'
    case 'IN_PROGRESS':
      return 'brewing'
    case 'READY':
      return 'ready'
    case 'COMPLETED':
    case 'CANCELLED':
      return 'done'
    default:
      return 'pending'
  }
}

function formatTime(value: string): string {
  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return value
  }

  return new Intl.DateTimeFormat('zh-CN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date)
}

function getElapsedMinutes(value: string): number {
  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return 0
  }

  return Math.max(0, Math.round((Date.now() - date.getTime()) / 60000))
}

async function request<T>(input: string, init?: RequestInit): Promise<T> {
  const response = await fetch(input, init)

  if (!response.ok) {
    let message = '请求失败，请稍后重试'

    try {
      const errorPayload = await response.json() as { message?: string }
      message = errorPayload.message || message
    } catch {
      // ignore malformed error payload
    }

    throw new Error(message)
  }

  return response.json() as Promise<T>
}

function mapOrderFromApi(order: BackendOrderResponse): CoffeeOrder {
  return {
    id: order.id,
    code: order.id,
    storeName: order.storeName,
    customerName: order.customerName,
    productCode: order.productCode,
    drinkName: order.drinkName,
    items: order.items?.length ? order.items : [order.drinkName],
    quantity: order.quantity,
    status: backendToFrontendStatus(order.status),
    createdAt: formatTime(order.createdAt),
    promisedReadyAt: formatTime(order.estimatedReadyAt),
    elapsedMinutes: getElapsedMinutes(order.createdAt),
    note: order.note,
  }
}

function mapOrderDetailFromApi(order: BackendOrderDetailResponse): OrderDetail {
  const summary = mapOrderFromApi(order)

  return {
    ...summary,
    size: order.size,
  }
}

export async function fetchOrders(): Promise<CoffeeOrder[]> {
  const payload = await request<BackendOrderListResponse>('/api/v1/orders')
  return payload.orders.map(mapOrderFromApi)
}

export async function patchOrderStatus(orderId: string, status: OrderStatus): Promise<CoffeeOrder> {
  const payload = await request<BackendOrderResponse>(`/api/v1/orders/${orderId}/status`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      status: frontendToBackendStatusMap[status],
    }),
  })

  return mapOrderFromApi(payload)
}

export async function fetchOrderDetail(orderId: string): Promise<OrderDetail> {
  const payload = await request<BackendOrderDetailResponse>(`/api/v1/orders/${orderId}`)
  return mapOrderDetailFromApi(payload)
}
