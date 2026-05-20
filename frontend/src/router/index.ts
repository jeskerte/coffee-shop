import { createRouter, createWebHistory } from 'vue-router'
import OrderBoardView from '@/pages/OrderBoardView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'order-board',
      component: OrderBoardView,
    },
  ],
})

export default router
