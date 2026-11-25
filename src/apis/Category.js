import httpInstance from '@/utils/http'

/**
 * @description: 取得一級分類資料
 * @param {*} id 分類 id
 * @return {*}
 */
export const getCategoryAPI = (id) => {
  // 第二個參數是設定物件，params 會變成網址參數 /category?id=xxx
  return httpInstance.get('/category', {
    params: { id }
  })
}

/**
 * @description: 取得二級分類列表資料（麵包屑用）
 * @param {*} id 二級分類 id
 * @return {*}
 */
export const getCategoryFilterAPI = (id) => {
  return httpInstance.get('/category/sub/filter', {
    params: { id }
  })
}

/**
 * @description: 取得二級分類的商品列表
 * @data {
 *   categoryId: 1005000,
 *   page: 1,
 *   pageSize: 20,
 *   sortField: 'publishTime' | 'orderNum' | 'evaluateNum'
 * }
 * @return {*}
 */
export const getSubCategoryAPI = (data) => {
  // POST 的第二個參數就是請求體（body），不用像 GET 包在 params 裡
  return httpInstance.post('/category/goods/temporary', data)
}
