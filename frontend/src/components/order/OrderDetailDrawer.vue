<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { buildDrinkImageUrl } from '@/utils/orderMedia'
import { getOrderStatusLabel, getOrderStatusTone } from '@/utils/overdue'
import type { CoffeeOrder, OrderDetail } from '@/types/order'

const props = defineProps<{
  open: boolean
  previewOrder: CoffeeOrder | null
  detail: OrderDetail | null
  loading: boolean
  error: string
}>()

const emit = defineEmits<{
  close: []
}>()

const activeOrder = computed(() => props.detail ?? props.previewOrder)
const imageSrc = ref('')

watch(activeOrder, (order) => {
  imageSrc.value = order ? buildDrinkImageUrl(order.productCode, order.drinkName) : ''
}, { immediate: true })

function handleImageError() {
  imageSrc.value = ''
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="drawer-layer"
      @click.self="emit('close')"
    >
      <aside
        class="detail-drawer"
        aria-label="订单详情"
      >
        <header class="detail-drawer__header">
          <div class="detail-drawer__heading">
            <p class="detail-drawer__kicker">
              订单详情
            </p>
            <h2 v-if="activeOrder">
              {{ activeOrder.code }} · {{ activeOrder.customerName }}
            </h2>
            <p
              v-if="activeOrder"
              class="detail-drawer__subtitle"
            >
              {{ activeOrder.storeName }} · {{ activeOrder.drinkName }} · {{ activeOrder.productCode || '产品编码待补充' }}
            </p>
          </div>
          <button
            class="detail-close-button"
            type="button"
            @click="emit('close')"
          >
            关闭
          </button>
        </header>

        <div
          v-if="loading && !detail"
          class="detail-state"
        >
          <p class="detail-drawer__kicker">
            正在加载
          </p>
          <h3>正在拉取订单详情</h3>
          <p class="detail-drawer__subtitle">
            详情数据会补充饮品图片和基础订单信息。
          </p>
        </div>

        <div
          v-else-if="error"
          class="detail-state"
        >
          <p class="detail-drawer__kicker">
            加载失败
          </p>
          <h3>订单详情暂时不可用</h3>
          <p class="detail-drawer__subtitle">
            {{ error }}
          </p>
        </div>

        <template v-else-if="activeOrder">
          <section class="detail-overview">
            <div class="detail-hero__media">
              <img
                v-if="imageSrc"
                :src="imageSrc"
                :alt="`${activeOrder.drinkName} 产品图`"
                class="detail-hero__image"
                @error="handleImageError"
              >
              <div
                v-else
                class="detail-hero__placeholder"
              >
                <span class="detail-hero__placeholder-kicker">饮品信息</span>
                <strong>{{ activeOrder.drinkName }}</strong>
                <p>{{ activeOrder.productCode || '产品编码待补充' }}</p>
              </div>
            </div>

            <div class="detail-overview__content">
              <div class="detail-overview__badges">
                <span
                  class="badge"
                  :class="`badge-${getOrderStatusTone(activeOrder.status)}`"
                >
                  {{ getOrderStatusLabel(activeOrder.status) }}
                </span>
                <span class="detail-code-badge">
                  {{ activeOrder.code }}
                </span>
              </div>

              <div class="detail-overview__headline">
                <h3>{{ activeOrder.drinkName }}</h3>
                <p class="detail-drawer__subtitle">
                  {{ activeOrder.storeName }} · {{ activeOrder.customerName }}
                </p>
              </div>

              <dl class="detail-summary-row">
                <div class="detail-summary-item">
                  <dt>已等待</dt>
                  <dd>{{ activeOrder.elapsedMinutes }} 分钟</dd>
                </div>
                <div class="detail-summary-item">
                  <dt>承诺出杯</dt>
                  <dd>{{ activeOrder.promisedReadyAt }}</dd>
                </div>
                <div class="detail-summary-item">
                  <dt>杯数</dt>
                  <dd>{{ activeOrder.quantity || activeOrder.items.length }} 杯</dd>
                </div>
              </dl>

              <dl class="detail-facts">
                <div>
                  <dt>产品编码</dt>
                  <dd>{{ activeOrder.productCode || '产品编码待补充' }}</dd>
                </div>
                <div>
                  <dt>杯型</dt>
                  <dd>{{ detail?.size || activeOrder.size || '标准杯' }}</dd>
                </div>
                <div>
                  <dt>创建时间</dt>
                  <dd>{{ activeOrder.createdAt }}</dd>
                </div>
                <div class="is-wide">
                  <dt>饮品明细</dt>
                  <dd>{{ activeOrder.items.join(' / ') }}</dd>
                </div>
              </dl>
            </div>
          </section>

          <section class="detail-section">
            <p class="detail-drawer__kicker">
              订单备注
            </p>
            <p class="detail-note">
              {{ activeOrder.note || '暂无备注' }}
            </p>
          </section>
        </template>
      </aside>
    </div>
  </Teleport>
</template>
