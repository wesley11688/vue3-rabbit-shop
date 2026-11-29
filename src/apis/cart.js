// 封裝購物車相關的介面函式（登入後才用得到，請求攔截器會自動帶 token）
import httpInstance from '@/utils/http'

// 加入購物車：影片寫 request({ url: '/member/cart', method: 'POST', data: { skuId, count } })
export const insertCartAPI = ({ skuId, count }) => {
  return httpInstance.post('/member/cart', {
    skuId,
    count
  })
}

// 取得最新的購物車列表
export const findNewCartListAPI = () => {
  return httpInstance.get('/member/cart')
}

// 刪除購物車：ids 是 skuId 陣列；axios 的 delete 要把請求體放在 { data } 裡
export const delCartAPI = (ids) => {
  return httpInstance.delete('/member/cart', {
    data: { ids }
  })
}

// 合併購物車：data 是 [{ skuId, selected, count }] 陣列；影片寫 request({ url, method: 'POST', data })
export const mergeCartAPI = (data) => {
  return httpInstance.post('/member/cart/merge', data)
}
