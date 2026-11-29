import httpInstance from '@/utils/http'

export const getOrderAPI = (id) =>{
  return httpInstance.get(`/member/order/${id}`)
}

// 模擬付款（不是 PC 版課程內容）：後台直接把訂單改成已付款，給模擬 LINE Pay 頁用
// 介面來自小兔鮮小程序版，和 PC 版是同一個後台
export const getPayMockAPI = (orderId) => {
  return httpInstance.get('/pay/mock', { params: { orderId } })
}
