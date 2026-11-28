// 引入初始化樣式檔
import '@/styles/common.scss'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

// 引用懶加載指令插件
import { lazyPlugin } from '@/directives'
// 引入全局組件
import { componentPlugin } from '@/components'

import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

const pinia = createPinia()
const app = createApp(App)

// 持久化插件裝在同一個 pinia 上；不能再 app.use(createPinia())，否則新的 pinia 會蓋掉這個
pinia.use(piniaPluginPersistedstate)
app.use(pinia)
app.use(router)
// 要在 mount 之前註冊，第一次渲染才找得到 v-img-lazy
app.use(lazyPlugin)
// 全域元件也要在 mount 之前註冊
app.use(componentPlugin)
app.mount('#app')
