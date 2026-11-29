// axios 基礎封裝
import axios from 'axios'
import { ElMessage } from 'element-plus'
import  {useUserStore } from '@/stores/user'
import 'element-plus/theme-chalk/el-message.css'
import router from '@/router'


const httpInstance = axios.create({
  baseURL: 'https://pcapi-xiaotuxian-front-devtest.itheima.net',
  timeout: 10000, // 測試後台有時超過 5 秒（訂單列表約 6 秒），改成等 10 秒
})

// 請求攔截器
httpInstance.interceptors.request.use(
  (config) => {
    const userStore = useUserStore()
    const token = userStore.userinfo.token
    if(token){
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (e) => Promise.reject(e),
)

// 回應攔截器：直接回傳 res.data
httpInstance.interceptors.response.use(
  (res) => res.data,
  (e) => {
    // 請求攔截器裡的 userStore 只在那個函式有效，這裡要再拿一次
    const userStore = useUserStore()
    // 後台的錯誤訊息在 e.response.data.message；逾時或斷網時沒有 response，用 ?. 避免報錯並顯示預設文字
    ElMessage.error(e.response?.data?.message || '網路異常，請稍後再試')
    // 401：token 過期或無效，清掉使用者資料並回登入頁（逾時沒有 response，也要加 ?.）
    if(e.response?.status === 401){
      userStore.clearUserInfo()
      router.push('/login')
    }
    return Promise.reject(e)
  },
)

export default httpInstance
