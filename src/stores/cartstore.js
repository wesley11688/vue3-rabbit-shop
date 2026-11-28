

// 封裝購物車模塊

import { defineStore } from "pinia";
import { computed, ref } from "vue";

export const useCartStore  = defineStore("cart", () => {
  // 購物車商品列表
  const cartList = ref([]);

  const addCart = (goods) => {
   const item = cartList.value.find((item) => { return item.skuId === goods.skuId})
   if(item){
    item.count++
   }else{
    cartList.value.push(goods)
   }
  }

  // 刪除購物車商品
  const delCart = (skuId) =>{
    cartList.value = cartList.value.filter((item) => { return item.skuId !== skuId})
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
    selectedPrice
  }
}, {
  // persist 是 defineStore 的第三個參數，放在 setup 函式外面
  persist: true
})