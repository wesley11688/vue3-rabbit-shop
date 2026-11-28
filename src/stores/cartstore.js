

// 封裝購物車模塊

import { defineStore } from "pinia";
import { ref } from "vue";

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

  return {
    cartList,
    addCart
  }
}, {
  // persist 是 defineStore 的第三個參數，放在 setup 函式外面
  persist: true
})