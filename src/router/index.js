import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/Home.vue'),
    meta: { title: '首页 - 跨境贸易综合管理平台' }
  },
  {
    path: '/traceability',
    name: 'Traceability',
    component: () => import('@/views/Traceability.vue'),
    meta: { title: '茶叶区块链溯源平台' }
  },
  {
    path: '/logistics',
    name: 'Logistics',
    component: () => import('@/views/Logistics.vue'),
    meta: { title: '茶路通物流智选系统' }
  },
  {
    path: '/finance',
    name: 'Finance',
    component: () => import('@/views/Finance.vue'),
    meta: { title: '跨境电商智能理财规划平台' }
  },
  {
    path: '/finance/product',
    name: 'FinanceProduct',
    component: () => import('@/views/FinanceProduct.vue'),
    meta: { title: '理财规划方案' }
  },
  {
    path: '/finance/introduce',
    name: 'FinanceIntroduce',
    component: () => import('@/views/FinanceIntroduce.vue'),
    meta: { title: '成功案例详情' }
  },
  {
    path: '/tea-global',
    name: 'TeaGlobal',
    component: () => import('@/views/TeaGlobal.vue'),
    meta: { title: '茶韵全球货盘网' }
  },
  {
    path: '/tea-global/cart',
    name: 'TeaCart',
    component: () => import('@/views/TeaCart.vue'),
    meta: { title: '购物车' }
  },
  {
    path: '/tea-global/detail/:id',
    name: 'TeaDetail',
    component: () => import('@/views/TeaDetail.vue'),
    meta: { title: '商品详情' }
  },
  {
    path: '/order-dashboard',
    name: 'OrderDashboard',
    component: () => import('@/views/OrderDashboard.vue'),
    meta: { title: '订单整合看板预警系统' }
  },
  {
    path: '/order-dashboard/data',
    name: 'OrderData',
    component: () => import('@/views/OrderData.vue'),
    meta: { title: '供应链管理预警分析界面' }
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

// 动态修改页面标题
router.afterEach((to) => {
  document.title = to.meta.title || '跨境贸易综合管理平台'
})

export default router
