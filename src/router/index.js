import { createRouter, createWebHistory } from 'vue-router'
// 一級路由
import Login from '@/views/Login/index.vue'
import Layout from '@/views/Layout/index.vue'

// 二級路由
import Home from '@/views/Home/index.vue'
import Category from '@/views/Category/index.vue'
import SubCategory from '@/views/SubCategory/index.vue'
import Detail from '@/views/Detail/index.vue'
import CartList from '@/views/CartList/index.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: Layout,
      children: [
        { path: '', component: Home }, // 預設二級路由
        { path: 'category/:id', component: Category }, // :id 是分類 id，用 route.params.id 取得
        { path: 'category/sub/:id', component: SubCategory }, // 二級分類，:id 是二級分類 id
        { path: 'detail/:id', component: Detail }, // 商品詳情，:id 是商品 id
        { path: 'cartlist', component: CartList }, // 購物車列表
      ],
    },
    { path: '/login', component: Login },
  ],
  // 路由滾動行為訂製
  scrollBehavior(){
    return{
      top:0
    }
  }
})

export default router
