// 管理使用者相關的資料
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useCartStore } from './cartstore'
import { loginAPI } from '@/apis/user'

import { mergeCartAPI } from '@/apis/cart'
export const useUserStore = defineStore('user', () => {
  // 要在 setup 函式裡呼叫 useCartStore() 才拿得到 store
  const cartStore = useCartStore()
  // 使用者資料（含 token）
  const userinfo = ref({})

  // 登入並存下使用者資料；參數是一個物件 { account, password }
  const getUserInfo = async ({ account, password }) => {
    const res = await loginAPI({ account, password })
    userinfo.value = res.result
    // 合併本地購物車到後端（要 await，合併完再拿最新列表）
    await mergeCartAPI(cartStore.cartList.map(item => {
      return {
        skuId: item.skuId,
        selected: item.selected,
        count: item.count
      }
    }))
    // 拿後端合併後的最新列表，蓋掉本地購物車
    await cartStore.updateNewList()
  }

  // 退出登入：清空使用者資料，同時清空購物車
  const clearUserInfo = () => {
    userinfo.value = {}
    cartStore.clearCart()
  }

  return {
    userinfo,
    getUserInfo,
    clearUserInfo
  }
},{
  persist: true
}
)
