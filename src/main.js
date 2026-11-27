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

const app = createApp(App)

app.use(createPinia())
app.use(router)
// 要在 mount 之前註冊，第一次渲染才找得到 v-img-lazy
app.use(lazyPlugin)
// 全域元件也要在 mount 之前註冊
app.use(componentPlugin)
app.mount('#app')
