import { computed, onMounted, ref } from 'vue'
import { fetchOrders, patchOrderStatus } from '@/api/orders'
import { isOrderOverdue } from '@/utils/overdue'
import type { CoffeeOrder, OrderFiltersState } from '@/types/order'

const defaultFilters = (): OrderFiltersState => ({
  keyword: '',
  status: 'all',
  store: 'all',
})

export function useOrders(initialOrders: CoffeeOrder[] = []) {
  const orders = ref(initialOrders)
  const filters = ref<OrderFiltersState>(defaultFilters())
  const loading = ref(initialOrders.length === 0)
  const error = ref('')
  const updatingOrderId = ref<string | null>(null)

  const stores = computed(() => ['all', ...new Set(orders.value.map((order) => order.storeName))])

  const filteredOrders = computed(() => {
    return orders.value.filter((order) => {
      const keyword = filters.value.keyword.trim().toLowerCase()
      const matchKeyword =
        keyword.length === 0 ||
        order.code.toLowerCase().includes(keyword) ||
        order.customerName.toLowerCase().includes(keyword) ||
        order.items.some((item) => item.toLowerCase().includes(keyword))

      const matchStatus = filters.value.status === 'all' || order.status === filters.value.status
      const matchStore = filters.value.store === 'all' || order.storeName === filters.value.store

      return matchKeyword && matchStatus && matchStore
    })
  })

  const summary = computed(() => ({
    total: orders.value.length,
    overdue: orders.value.filter((order) => isOrderOverdue(order)).length,
    brewing: orders.value.filter((order) => order.status === 'brewing').length,
    ready: orders.value.filter((order) => order.status === 'ready').length,
  }))

  function patchFilters(next: Partial<OrderFiltersState>) {
    filters.value = {
      ...filters.value,
      ...next,
    }
  }

  function resetFilters() {
    filters.value = defaultFilters()
  }

  async function loadOrders() {
    loading.value = true
    error.value = ''

    try {
      orders.value = await fetchOrders()
    } catch (loadError) {
      error.value = loadError instanceof Error ? loadError.message : '订单加载失败'
    } finally {
      loading.value = false
    }
  }

  async function updateOrderStatus(orderId: string, status: CoffeeOrder['status']) {
    updatingOrderId.value = orderId
    error.value = ''

    try {
      const updatedOrder = await patchOrderStatus(orderId, status)
      orders.value = orders.value.map((order) => (order.id === orderId ? updatedOrder : order))
    } catch (updateError) {
      error.value = updateError instanceof Error ? updateError.message : '订单状态更新失败'
      throw updateError
    } finally {
      updatingOrderId.value = null
    }
  }

  if (initialOrders.length === 0) {
    onMounted(() => {
      void loadOrders()
    })
  }

  return {
    orders,
    filters,
    loading,
    error,
    updatingOrderId,
    stores,
    summary,
    filteredOrders,
    patchFilters,
    resetFilters,
    loadOrders,
    updateOrderStatus,
  }
}
