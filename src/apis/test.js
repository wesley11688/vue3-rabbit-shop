import httpInstance from '@/utils/http'

// 測試介面：取得首頁分類
export function getCategory() {
  return httpInstance({
    url: 'home/category/head',
  })
}
