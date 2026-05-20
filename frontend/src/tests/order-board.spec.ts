import { nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, expect, it, vi, afterEach } from 'vitest'
import OrderBoardView from '@/pages/OrderBoardView.vue'
import { mockOrders } from '@/mock/orders'
import { fetchOrderDetail } from '@/api/orders'
import { useOrders } from '@/composables/useOrders'
import { buildDrinkImageUrl } from '@/utils/orderMedia'
import { getOverdueThreshold, isOrderOverdue } from '@/utils/overdue'

const flushPromises = async () => {
  await Promise.resolve()
  await Promise.resolve()
  await nextTick()
  await new Promise((resolve) => setTimeout(resolve, 0))
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('CoffeeFlow 订单看板', () => {
  it('根据超时规则识别订单状态', () => {
    expect(getOverdueThreshold('pending')).toBe(10)
    expect(isOrderOverdue(mockOrders[0])).toBe(true)
    expect(isOrderOverdue(mockOrders[1])).toBe(false)
    expect(getOverdueThreshold('ready')).toBe(5)
  })

  it('按产品编码匹配本地饮品图片', () => {
    expect(buildDrinkImageUrl('CF-BEV-001', '燕麦拿铁')).toBe('/drinks/CF-BEV-001.png')
    expect(buildDrinkImageUrl(undefined, '橙C美式')).toBe('/drinks/CF-BEV-012.png')
    expect(buildDrinkImageUrl('CF-BEV-014', '抹茶椰云')).toBe('/drinks/CF-BEV-014.png')
    expect(buildDrinkImageUrl('CF-BEV-999', '未知饮品')).toBe('')
  })

  it('支持 useOrders 基础筛选', () => {
    const { filters, filteredOrders } = useOrders(mockOrders)

    filters.value.status = 'ready'
    expect(filteredOrders.value).toHaveLength(1)
    expect(filteredOrders.value[0].code).toBe('CF-1026')

    filters.value = {
      ...filters.value,
      keyword: '中关村',
    }
    expect(filteredOrders.value).toHaveLength(0)

    filters.value = {
      ...filters.value,
      keyword: '',
      status: 'all',
      store: '中关村店',
    }
    expect(filteredOrders.value).toHaveLength(2)
  })

  it('渲染订单看板并响应状态筛选', async () => {
    vi.stubGlobal('fetch', vi.fn().mockImplementation(async (input: RequestInfo | URL) => {
      const url = String(input)

      if (url.endsWith('/api/v1/orders')) {
        return {
          ok: true,
          json: async () => ({
            total: 2,
            orders: [
              {
                id: 'CF-1024',
                storeName: '国贸店',
                customerName: '林夏',
                productCode: 'CF-BEV-001',
                drinkName: '燕麦拿铁',
                items: ['燕麦拿铁', '冰美式'],
                quantity: 2,
                status: 'NEW',
                createdAt: '2026-05-18T09:08:00',
                estimatedReadyAt: '2026-05-18T09:18:00',
                note: '先出冰美式',
              },
              {
                id: 'CF-1026',
                storeName: '国贸店',
                customerName: '顾言',
                productCode: 'CF-BEV-014',
                drinkName: '抹茶椰云',
                items: ['抹茶椰云'],
                quantity: 1,
                status: 'READY',
                createdAt: '2026-05-18T09:00:00',
                estimatedReadyAt: '2026-05-18T09:16:00',
                note: '联系骑手取单',
              },
            ],
          }),
        }
      }

      return {
        ok: true,
        json: async () => ({
          id: 'CF-1024',
          storeName: '国贸店',
          customerName: '林夏',
          productCode: 'CF-BEV-001',
          drinkName: '燕麦拿铁',
          items: ['燕麦拿铁', '冰美式'],
          size: '大杯',
          quantity: 2,
          status: 'NEW',
          createdAt: '2026-05-18T09:08:00',
          estimatedReadyAt: '2026-05-18T09:18:00',
          note: '先出冰美式',
        }),
      }
    }))

    const wrapper = mount(OrderBoardView)
    await flushPromises()

    expect(wrapper.text()).toContain('总订单')
    expect(wrapper.text()).toContain('超时订单')
    expect(wrapper.text()).toContain('制作中')
    expect(wrapper.text()).toContain('CF-1024')
    expect(wrapper.text()).not.toContain('订单看板')
    expect(wrapper.text()).not.toContain('基础筛选')
    expect(wrapper.text()).not.toContain('当前分布')

    await wrapper.get('[data-testid="status-filter"]').setValue('ready')

    expect(wrapper.text()).toContain('CF-1026')
    expect(wrapper.text()).not.toContain('CF-1024')
  })

  it('支持打开订单详情抽屉', async () => {
    vi.stubGlobal('fetch', vi.fn().mockImplementation(async (input: RequestInfo | URL) => {
      const url = String(input)

      if (url.endsWith('/api/v1/orders')) {
        return {
          ok: true,
          json: async () => ({
            total: 1,
            orders: [
              {
                id: 'CF-1024',
                storeName: '国贸店',
                customerName: '林夏',
                productCode: 'CF-BEV-001',
                drinkName: '燕麦拿铁',
                items: ['燕麦拿铁', '冰美式'],
                quantity: 2,
                status: 'NEW',
                createdAt: '2026-05-18T09:08:00',
                estimatedReadyAt: '2026-05-18T09:18:00',
                note: '先出冰美式',
              },
            ],
          }),
        }
      }

      return {
        ok: true,
        json: async () => ({
          id: 'CF-1024',
          storeName: '国贸店',
          customerName: '林夏',
          productCode: 'CF-BEV-001',
          drinkName: '燕麦拿铁',
          items: ['燕麦拿铁', '冰美式'],
          size: '大杯',
          quantity: 2,
          status: 'NEW',
          createdAt: '2026-05-18T09:08:00',
          estimatedReadyAt: '2026-05-18T09:18:00',
          note: '先出冰美式',
        }),
      }
    }))

    const detail = await fetchOrderDetail('CF-1024')
    expect(detail.productCode).toBe('CF-BEV-001')
    expect(detail.size).toBe('大杯')

    const wrapper = mount(OrderBoardView, {
      global: {
        stubs: {
          Teleport: true,
        },
      },
    })

    await flushPromises()
    await wrapper.get('[data-testid="order-card-CF-1024"]').trigger('click')
    await flushPromises()

    expect(wrapper.text()).toContain('订单详情')
    expect(wrapper.text()).toContain('CF-BEV-001')
    expect(wrapper.text()).toContain('大杯')
    expect(wrapper.html()).toContain('/drinks/CF-BEV-001.png')
  })
})
