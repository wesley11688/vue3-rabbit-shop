// 封裝所有和使用者相關的介面函式
import httpInstance from '@/utils/http'

// 登入：影片寫 request({ url: '/login', method: 'POST', data })，這裡改用 httpInstance.post(網址, 資料)
export const loginAPI = ({ account, password }) => {
  return httpInstance.post('/login', {
    account,
    password
  })
}
