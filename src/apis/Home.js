import httpInstance from '@/utils/http'

// 取得 banner
export const getBannerAPI = () => {
  return httpInstance.get('/home/banner')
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
