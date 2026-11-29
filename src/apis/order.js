// 會員中心「我的訂單」相關的介面函式
import httpInstance from '@/utils/http'

/*
params: {
  orderState: 0, // 訂單狀態，0 是全部
  page: 1,       // 第幾頁
  pageSize: 2    // 每頁幾筆
}
*/
// 取得我的訂單列表：影片寫 request({ url: '/member/order', method: 'GET', params })
export const getUserOrder = (params) => {
  return httpInstance.get('/member/order', { params })
}
