

// 封裝購物車模塊

import { defineStore } from "pinia";
import { computed, ref } from "vue";
import { useUserStore } from './user'
import { insertCartAPI, findNewCartListAPI, delCartAPI } from '@/apis/cart'


export const useCartStore  = defineStore("cart", () => {
  const userStore = useUserStore();
  // 有 token 就是登入；退出後 userinfo 是 {}，token 是 undefined，不能用 !== "" 判斷
  const isLogin = computed(() => {
    return !!userStore.userinfo.token
  });

  // 購物車商品列表
  const cartList = ref([]);

  const addCart = async (goods) => {
    if (isLogin.value) {
      // 登入：呼叫介面加入購物車，再拿最新列表覆蓋本地
      const { skuId, count } = goods
      await insertCartAPI({ skuId, count })
      await updateNewList()
    } else {
      // 沒登入：照原本的本地購物車邏輯
      const item = cartList.value.find((item) => { return item.skuId === goods.skuId})
      if(item){
        item.count++
      }else{
        cartList.value.push(goods)
      }
    }
  }

  // 拿後端最新的購物車列表，覆蓋本地（加入和刪除都會用到）
  const updateNewList = async () => {
    const res = await findNewCartListAPI()
    cartList.value = res.result
  }

  // 刪除購物車商品
  const delCart = async (skuId) =>{
    if (isLogin.value) {
      // 登入：呼叫介面刪除（參數是陣列），再拿最新列表
      await delCartAPI([skuId])
      await updateNewList()
    } else {
      // 沒登入：本地用 filter 留下其他商品
      cartList.value = cartList.value.filter((item) => { return item.skuId !== skuId})
    }
  }

  // 計算屬性
  // 箭頭函式有大括號就要自己寫 return，computed 和 reduce 兩層都要
  // 總數量：所有商品 count 相加
  const allCount = computed(() => {
    return cartList.value.reduce((a, c) => {
      return a + c.count
    }, 0)
  })

  // 總價：每筆 count * price 相加
  const allPrice = computed(() => {
    return cartList.value.reduce((a, c) => {
      return a + c.count * c.price
    }, 0)
  })

  // 單選：用 skuId 找到那筆商品，改它的 selected
  const singleCheck = (skuId, selected) => {
    const item = cartList.value.find((item) => item.skuId === skuId)
    item.selected = selected
  }

  // 全選：把每筆商品的 selected 都設成全選框的值
  const allCheck = (selected) => {
    cartList.value.forEach((item) => (item.selected = selected))
  }

  // 是否全選：每一筆都選中才是 true（every）；空陣列的 every 會回傳 true，所以先判斷有沒有商品
  const isAll = computed(() => cartList.value.length > 0 && cartList.value.every((item) => item.selected))

  // 已選數量：先 filter 出選中的，再把 count 相加
  const selectedCount = computed(() =>
    cartList.value.filter((item) => item.selected).reduce((a, c) => a + c.count, 0)
  )

  // 已選金額：選中的商品 count * price 相加
  const selectedPrice = computed(() =>
    cartList.value.filter((item) => item.selected).reduce((a, c) => a + c.count * c.price, 0)
  )

  // 清除購物車（退出登入時由 userStore 呼叫）
  const clearCart = () => {
    cartList.value = []
  }

  return {
    cartList,
    addCart,
    delCart,
    allCount,
    allPrice,
    singleCheck,
    allCheck,
    isAll,
    selectedCount,
    selectedPrice,
    clearCart,
    updateNewList
  }
}, {
  // persist 是 defineStore 的第三個參數，放在 setup 函式外面
  persist: true
})