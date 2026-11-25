// 分類頁輪播圖的業務邏輯
import { ref, onMounted } from 'vue'
import { getBannerAPI } from '@/apis/Home'

export function useBanner() {
  const bannerList = ref([])

  const getBanner = () => {
    // '2' 是商品頁的投放位置；函式參數直接傳值，不能寫 名稱:值
    getBannerAPI('2').then((res) => {
      bannerList.value = res.result
    })
  }

  onMounted(() => getBanner())

  return { bannerList }
}
