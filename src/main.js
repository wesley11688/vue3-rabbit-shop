// 引入初始化樣式檔
import '@/styles/common.scss'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

// 引用懶加載指令插件
import { lazyPlugin } from '@/directives'

const app = createApp(App)

app.use(createPinia())
app.use(router)
// 要在 mount 之前註冊，第一次渲染才找得到 v-img-lazy
app.use(lazyPlugin)
app.mount('#app')
