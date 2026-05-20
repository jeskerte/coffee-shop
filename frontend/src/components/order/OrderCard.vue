<script setup lang="ts">
import { computed } from 'vue'
import { getOrderStatusLabel, getOrderStatusTone, isOrderOverdue } from '@/utils/overdue'
import type { CoffeeOrder, OrderStatus } from '@/types/order'

const props = defineProps<{
  order: CoffeeOrder
  updating?: boolean
}>()

const emit = defineEmits<{
  'update-status': [value: OrderStatus]
  'open-detail': []
}>()

const overdue = computed(() => isOrderOverdue(props.order))
const tone = computed(() => getOrderStatusTone(props.order.status))
const nextAction = computed(() => {
  switch (props.order.status) {
    case 'pending':
      return { label: '开始制作', status: 'brewing' as const }
    case 'brewing':
      return { label: '标记待取餐', status: 'ready' as const }
    case 'ready':
      return { label: '标记已完成', status: 'done' as const }
    default:
      return null
  }
})
</script>

<template>
  <article
    class="order-card"
    :class="[`tone-${tone}`, { 'is-overdue': overdue }]"
    :data-testid="`order-card-${order.code}`"
    role="button"
    tabindex="0"
    @click="emit('open-detail')"
    @keydown.enter.prevent="emit('open-detail')"
    @keydown.space.prevent="emit('open-detail')"
  >
    <div class="order-card__header">
      <div class="order-card__identity">
        <div class="order-code-row">
          <p class="order-code">
            {{ order.code }}
          </p>
          <span class="order-count">
            {{ order.quantity || order.items.length }} 杯
          </span>
        </div>
        <h3>{{ order.customerName }}</h3>
        <p class="order-subtitle">
          {{ order.drinkName }} · {{ order.storeName }}
        </p>
      </div>
      <div class="badges">
        <span
          class="badge"
          :class="`badge-${tone}`"
        >{{ getOrderStatusLabel(order.status) }}</span>
        <span
          v-if="overdue"
          class="badge badge-overdue"
        >已超时</span>
      </div>
    </div>

    <dl class="order-meta">
      <div class="order-meta__item is-emphasis">
        <dt>已等待</dt>
        <dd>{{ order.elapsedMinutes }} 分钟</dd>
      </div>
      <div class="order-meta__item">
        <dt>承诺出杯</dt>
        <dd>{{ order.promisedReadyAt }}</dd>
      </div>
      <div class="order-meta__item">
        <dt>创建</dt>
        <dd>{{ order.createdAt }}</dd>
      </div>
    </dl>

    <div class="order-card__footer">
      <p
        v-if="order.note"
        class="order-note"
      >
        {{ order.note || '暂无备注' }}
      </p>
      <div class="order-card__actions">
        <span class="status-action-note">
          {{ order.items.length }} 项饮品
        </span>
        <button
          v-if="nextAction"
          class="primary-button"
          type="button"
          :disabled="updating"
          @click.stop="emit('update-status', nextAction.status)"
        >
          {{ updating ? '更新中...' : nextAction.label }}
        </button>
      </div>
    </div>
  </article>
</template>
