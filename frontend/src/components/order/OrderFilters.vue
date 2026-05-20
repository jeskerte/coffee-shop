<script setup lang="ts">
import type { OrderFiltersState, OrderStatus } from '@/types/order'

const props = defineProps<{
  filters: OrderFiltersState
  stores: string[]
}>()

const emit = defineEmits<{
  update: [value: Partial<OrderFiltersState>]
  reset: []
}>()

const statusOptions: Array<{ label: string; value: 'all' | OrderStatus }> = [
  { label: '全部状态', value: 'all' },
  { label: '待制作', value: 'pending' },
  { label: '制作中', value: 'brewing' },
  { label: '待取餐', value: 'ready' },
  { label: '已完成', value: 'done' },
]
</script>

<template>
  <section class="panel filters-panel">
    <div class="filters-toolbar">
      <button
        class="ghost-button"
        type="button"
        @click="emit('reset')"
      >
        重置
      </button>
    </div>

    <div class="filters-grid">
      <label>
        <span>关键词</span>
        <input
          :value="props.filters.keyword"
          data-testid="keyword-filter"
          placeholder="订单号 / 顾客 / 饮品"
          type="text"
          @input="emit('update', { keyword: ($event.target as HTMLInputElement).value })"
        >
      </label>

      <label>
        <span>状态</span>
        <select
          :value="props.filters.status"
          data-testid="status-filter"
          @change="emit('update', { status: ($event.target as HTMLSelectElement).value as OrderFiltersState['status'] })"
        >
          <option
            v-for="option in statusOptions"
            :key="option.value"
            :value="option.value"
          >
            {{ option.label }}
          </option>
        </select>
      </label>

      <label>
        <span>门店</span>
        <select
          :value="props.filters.store"
          data-testid="store-filter"
          @change="emit('update', { store: ($event.target as HTMLSelectElement).value })"
        >
          <option
            v-for="store in props.stores"
            :key="store"
            :value="store"
          >
            {{ store === 'all' ? '全部门店' : store }}
          </option>
        </select>
      </label>
    </div>
  </section>
</template>
