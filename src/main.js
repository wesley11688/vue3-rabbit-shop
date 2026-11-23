// 引入初始化樣式檔
import '@/styles/common.scss'
import { useIntersectionObserver } from '@vueuse/core'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)

// 全域自訂指令：圖片懶載入，用法 <img v-img-lazy="圖片網址" />
// 要在 app.mount 之前註冊，不然第一次渲染時會找不到這個指令
app.directive('img-lazy', {
  // mounted：指令綁定的元素掛載到頁面之後執行
  mounted(el, binding) {
    // el：指令綁定的元素（這裡是 img）
    // binding.value：等號後面綁定的值（這裡是圖片網址）

    // 監聽 el 有沒有進入可視範圍，回傳的 stop 可以停止監聽
    const { stop } = useIntersectionObserver(el, ([entry]) => {
      // entry.isIntersecting：元素是否進入可視範圍
      if (entry.isIntersecting) {
        // 進入可視範圍才設定 src，瀏覽器這時才會發出圖片請求
        el.src = binding.value
        // 圖片已經載入，停止監聽，避免捲動時重複觸發
        stop()
      }
    })
  },
})

app.mount('#app')
