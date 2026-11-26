import httpInstance from '@/utils/http'


export const getDetail = (id) =>{
  return httpInstance.get('/goods',{
    params:{
      id
     }
  })
}

/**
 * @description: 取得熱榜商品
 * @param {Number} id 商品 id
 * @param {Number} type 1：24 小時熱榜，2：週熱榜
 * @param {Number} limit 取幾筆，預設 3
 * @return {*}
 */
export const fetchHotGoodsAPI = ({ id, type, limit = 3 }) => {
  return httpInstance.get('/goods/hot', {
    params: { id, type, limit }
  })
}
