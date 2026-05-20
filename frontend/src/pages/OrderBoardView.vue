<script setup lang="ts">
import { computed, ref } from 'vue'
import { fetchOrderDetail } from '@/api/orders'
import OrderCard from '@/components/order/OrderCard.vue'
import OrderDetailDrawer from '@/components/order/OrderDetailDrawer.vue'
import OrderFilters from '@/components/order/OrderFilters.vue'
import SummaryCard from '@/components/order/SummaryCard.vue'
import { useOrders } from '@/composables/useOrders'
import type { OrderDetail, OrderStatus } from '@/types/order'

const {
  orders,
  filters,
  stores,
  summary,
  filteredOrders,
  loading,
  error,
  updatingOrderId,
  patchFilters,
  resetFilters,
  loadOrders,
  updateOrderStatus,
} = useOrders()

const detailDrawerOpen = ref(false)
const selectedOrderId = ref<string | null>(null)
const selectedOrderDetail = ref<OrderDetail | null>(null)
const detailLoading = ref(false)
const detailError = ref('')

const summaryCards = computed<Array<{ label: string; value: number; hint: string; tone: 'neutral' | 'danger' | 'accent' | 'calm' }>>(() => [
  { label: '总订单', value: summary.value.total, hint: '当前看板中的订单总量', tone: 'neutral' },
  { label: '超时订单', value: summary.value.overdue, hint: '需要优先处理的异常订单', tone: 'danger' },
  { label: '制作中', value: summary.value.brewing, hint: '反映门店当前制作负载', tone: 'accent' },
  { label: '待取餐', value: summary.value.ready, hint: '已完成制作等待交付', tone: 'calm' },
])

const selectedOrderPreview = computed(() => {
  if (!selectedOrderId.value) {
    return null
  }

  return orders.value.find((order) => order.id === selectedOrderId.value) ?? null
})

async function openOrderDetail(orderId: string) {
  detailDrawerOpen.value = true
  selectedOrderId.value = orderId
  selectedOrderDetail.value = null
  detailError.value = ''
  detailLoading.value = true

  try {
    selectedOrderDetail.value = await fetchOrderDetail(orderId)
  } catch (fetchError) {
    detailError.value = fetchError instanceof Error ? fetchError.message : '订单详情加载失败'
  } finally {
    detailLoading.value = false
  }
}

function closeOrderDetail() {
  detailDrawerOpen.value = false
  selectedOrderId.value = null
  selectedOrderDetail.value = null
  detailError.value = ''
}

async function handleUpdateOrderStatus(orderId: string, status: OrderStatus) {
  await updateOrderStatus(orderId, status)

  if (selectedOrderId.value === orderId && detailDrawerOpen.value) {
    await openOrderDetail(orderId)
  }
}
</script>

<template>
  <main class="board-shell">
    <section class="summary-grid">
      <SummaryCard
        v-for="card in summaryCards"
        :key="card.label"
        :hint="card.hint"
        :label="card.label"
        :tone="card.tone"
        :value="card.value"
      />
    </section>

    <section class="content-grid">
      <section class="main-column">
        <OrderFilters
          :filters="filters"
          :stores="stores"
          @reset="resetFilters"
          @update="patchFilters"
        />

        <section
          v-if="error"
          class="panel inline-alert"
        >
          <div>
            <p class="eyebrow">
              请求异常
            </p>
            <h2>订单数据暂时不可用</h2>
            <p class="insight-copy">
              {{ error }}
            </p>
          </div>
          <button
            class="ghost-button"
            type="button"
            @click="loadOrders"
          >
            重新加载
          </button>
        </section>

        <section class="panel board-panel">
          <div
            v-if="loading"
            class="empty-state"
          >
            <p>订单数据加载中</p>
          </div>
          <div
            v-else-if="filteredOrders.length"
            class="order-list"
          >
            <OrderCard
              v-for="order in filteredOrders"
              :key="order.id"
              :order="order"
              :updating="updatingOrderId === order.id"
              @open-detail="openOrderDetail(order.id)"
              @update-status="handleUpdateOrderStatus(order.id, $event)"
            />
          </div>
          <div
            v-else
            class="empty-state"
          >
            <p>当前筛选条件下没有订单</p>
            <button
              class="ghost-button"
              type="button"
              @click="resetFilters"
            >
              恢复默认筛选
            </button>
          </div>
        </section>
      </section>
    </section>

    <OrderDetailDrawer
      :detail="selectedOrderDetail"
      :error="detailError"
      :loading="detailLoading"
      :open="detailDrawerOpen"
      :preview-order="selectedOrderPreview"
      @close="closeOrderDetail"
    />
  </main>
</template>
