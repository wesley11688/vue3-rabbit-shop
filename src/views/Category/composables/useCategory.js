// 分類資料的業務邏輯（路由參數變化時重新請求）
import { ref, onMounted } from 'vue'
// useRoute 讀目前頁面的路由資訊（params、query）；useRouter 才是用來跳轉頁面
import { useRoute, onBeforeRouteUpdate } from 'vue-router'
import { getCategoryAPI } from '@/apis/Category'

export function useCategory() {
  // 介面回傳一個分類物件 { id, name, children... }，所以初始值用 {}
  const categoryData = ref({})
  const route = useRoute()

  // 定義函式時給參數預設值；呼叫時只傳值
  const getCategory = (id = route.params.id) => {
    getCategoryAPI(id).then((res) => {
      // 攔截器已經回傳 res.data，資料在 result 裡
      categoryData.value = res.result
    })
  }

  onMounted(() => getCategory())
  // 這時 route 還是舊網址，要用 to.params.id
  onBeforeRouteUpdate((to) => getCategory(to.params.id))

  return { categoryData }
}
