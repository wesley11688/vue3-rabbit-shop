// 封裝所有和使用者相關的介面函式
import httpInstance from '@/utils/http'

// 登入：影片寫 request({ url: '/login', method: 'POST', data })，這裡改用 httpInstance.post(網址, 資料)
export const loginAPI = ({ account, password }) => {
  return httpInstance.post('/login', {
    account,
    password
  })
}

// 猜你喜歡：limit 是要幾筆，預設 4 筆
export const getLikeListAPI = ({ limit = 4 }) => {
  return httpInstance.get('/goods/relevant', {
    params: { limit }
  })
}
