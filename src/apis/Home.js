import httpInstance from '@/utils/http'

// 取得 banner
// distributionSite：投放位置，'1' 首頁（預設）、'2' 商品頁（分類頁）
export const getBannerAPI = (distributionSite = '1') => {
  return httpInstance.get('/home/banner', { params: { distributionSite } })
}

/**
 * @description: 取得新鮮好物
 * @param {*}
 * @return {*}
 */
export const findNewAPI = () => {
  return httpInstance.get('/home/new')
}

/**
 * @description: 取得人氣推薦
 * @param {*}
 * @return {*}
 */
export const getHotAPI = () => {
  return httpInstance.get('/home/hot')
}

/**
 * @description: 取得所有商品模組（產品列表）
 * @param {*}
 * @return {*}
 */
export const getGoodsAPI = () => {
  return httpInstance.get('/home/goods')
}
