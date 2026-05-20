import type { CoffeeOrder, OrderStatus } from '@/types/order'

const overdueThresholdMap: Record<OrderStatus, number> = {
  pending: 10,
  brewing: 12,
  ready: 5,
  done: Number.POSITIVE_INFINITY,
}

export function getOverdueThreshold(status: OrderStatus): number {
  return overdueThresholdMap[status]
}

export function isOrderOverdue(order: CoffeeOrder): boolean {
  return order.elapsedMinutes > getOverdueThreshold(order.status)
}

export function getOrderStatusLabel(status: OrderStatus): string {
  const labelMap: Record<OrderStatus, string> = {
    pending: '待制作',
    brewing: '制作中',
    ready: '待取餐',
    done: '已完成',
  }

  return labelMap[status]
}

export function getOrderStatusTone(status: OrderStatus): string {
  const toneMap: Record<OrderStatus, string> = {
    pending: 'pending',
    brewing: 'brewing',
    ready: 'ready',
    done: 'done',
  }

  return toneMap[status]
}
