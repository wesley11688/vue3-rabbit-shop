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
import Checkout from '@/views/Checkout/index.vue'
import Pay from '@/views/Pay/index.vue'
import PayBack from '@/views/Pay/PayBack.vue'
import MockPay from '@/views/Pay/MockPay.vue'
import Member from '@/views/Member/index.vue'
import UserInfo from '@/views/Member/components/UserInfo.vue'
import UserOrder from '@/views/Member/components/UserOrder.vue'
import NotFound from '@/views/NotFound/index.vue'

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
        { path: 'checkout', component: Checkout }, // 結帳頁（訂單頁）
        { path: 'pay', component: Pay }, // 支付頁，訂單 id 用 ?id= 帶過來
        { path: 'paycallback', component: PayBack }, // 支付結果頁，付完款跳回來，結果用 ?payResult=&orderId= 帶回
        { path: 'member', component: Member , children: [
          { path: '', component: UserInfo }, // 個人中心
          { path: 'order', component: UserOrder }, // 我的訂單
        ] }, // 會員中心
      ],
    },
    { path: '/login', component: Login },
    // 模擬付款頁（測試用，不是課程內容）：像真的付款平台一樣不套網站頭尾，所以放一級路由
    // :platform 是哪一家（linepay、ecpay、jkopay、visa），用 route.params.platform 取得
    { path: '/mockpay/:platform', component: MockPay },
    // 404：上面都沒對到的網址，放最後
    { path: '/:pathMatch(.*)*', component: NotFound },
  ],
  // 路由滾動行為訂製
  scrollBehavior(){
    return{
      top:0
    }
  }
})

export default router
