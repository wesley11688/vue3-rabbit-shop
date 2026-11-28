// 管理使用者相關的資料
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { loginAPI } from '@/apis/user'

export const useUserStore = defineStore('user', () => {
  // 使用者資料（含 token）
  const userinfo = ref({})

  // 登入並存下使用者資料；參數是一個物件 { account, password }
  const getUserInfo = async ({ account, password }) => {
    const res = await loginAPI({ account, password })
    userinfo.value = res.result
  }

  return {
    userinfo,
    getUserInfo
  }
},{
  persist: true
}
)
