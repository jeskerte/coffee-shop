export type OrderStatus = 'pending' | 'brewing' | 'ready' | 'done'

export interface CoffeeOrder {
  id: string
  code: string
  storeName: string
  customerName: string
  productCode?: string
  drinkName: string
  items: string[]
  size?: string
  quantity?: number
  status: OrderStatus
  createdAt: string
  promisedReadyAt: string
  elapsedMinutes: number
  note?: string
}

export interface OrderDetail extends CoffeeOrder {}

export interface OrderFiltersState {
  keyword: string
  status: 'all' | OrderStatus
  store: 'all' | string
}
