import { ref } from 'vue'
import { defineStore } from 'pinia'
import { getCategoryAPI } from '@/apis/Layout'

export const useCategoryStore = defineStore('category', () => {
  // state：導覽列資料
  const categoryList = ref([])

  // action：取得導覽列資料
  const getCategory = async () => {
    const res = await getCategoryAPI()
    categoryList.value = res.result
  }

  return { categoryList, getCategory }
})
