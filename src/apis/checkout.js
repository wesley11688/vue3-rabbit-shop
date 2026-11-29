// 結帳頁相關的介面函式
import httpInstance from '@/utils/http'

// 取得結帳資訊（商品、地址、金額）；要加 export 別的檔案才 import 得到
export const getCheckInfoAPI = () => {
  return httpInstance.get('/member/order/pre')
}

// 建立訂單：data 含地址、商品、配送時間、付款方式；回傳的 result.id 是訂單 id
// 影片寫 request({ url: '/member/order', method: 'POST', data })
export const createOrderAPI = (data) => {
  return httpInstance.post('/member/order', data)
}