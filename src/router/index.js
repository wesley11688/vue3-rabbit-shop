import { createRouter, createWebHistory } from 'vue-router'
// 一級路由
import Login from '@/views/Login/index.vue'
import Layout from '@/views/Layout/index.vue'

// 二級路由
import Home from '@/views/Home/index.vue'
import Category from '@/views/Category/index.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: Layout,
      children: [
        { path: '', component: Home }, // 預設二級路由
        { path: 'category', component: Category },
      ],
    },
    { path: '/login', component: Login },
  ],
})

export default router
