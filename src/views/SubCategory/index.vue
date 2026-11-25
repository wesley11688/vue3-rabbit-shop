<!-- 二級分類頁：依課程畫面整理，樣式憑記憶寫，拿到老師原檔後以原檔為準 -->
<script setup>
import { getCategoryFilterAPI, getSubCategoryAPI } from '@/apis/Category'
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import GoodsItem from '@/views/Home/components/GoodsItem.vue'

const route = useRoute()

// 麵包屑資料：介面回傳物件 { id, name, parentId, parentName, ... }
const categoryData = ref({})
const getCategoryData = async () => {
  const res = await getCategoryFilterAPI(route.params.id)
  categoryData.value = res.result
}

// 商品列表
const goodList = ref([])
// 基礎參數：POST 要傳物件；之後切換排序、載入更多只要改這個物件
const reqData = ref({
  categoryId: route.params.id,
  page: 1,
  pageSize: 20,
  sortField: 'publishTime'
})
const getGoodList = async () => {
  const res = await getSubCategoryAPI(reqData.value)
  // 商品陣列在 result.items
  goodList.value = res.result.items
}

// 切換分頁：v-model 已經改好 sortField，頁碼回到第 1 頁重新請求
const tabChange = () => {
  reqData.value.page = 1
  // 換排序後要重新開放無限載入
  disabled.value = false
  getGoodList()
}

// 無限載入：資料載完就停止監聽，不然捲到底會一直發請求
const disabled = ref(false)
const load = async () => {
  reqData.value.page++
  // 用商品列表的介面，帶上已經加 1 的頁碼
  const res = await getSubCategoryAPI(reqData.value)
  // 新資料接在舊資料後面
  goodList.value = [...goodList.value, ...res.result.items]
  if (res.result.items.length === 0) {
    disabled.value = true
  }
}

onMounted(() => {
  getCategoryData()
  getGoodList()
})
</script>

<template>
  <div class="container">
    <!-- 麵包屑 -->
    <div class="bread-container">
      <el-breadcrumb separator=">">
        <el-breadcrumb-item :to="{ path: '/' }">首頁</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: `/category/${categoryData.parentId}` }">{{ categoryData.parentName }}</el-breadcrumb-item>
        <el-breadcrumb-item>{{ categoryData.name }}</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <div class="sub-container">
      <!-- name 是之後傳給介面的排序欄位 -->
      <el-tabs v-model="reqData.sortField" @tab-change="tabChange">
        <el-tab-pane label="最新商品" name="publishTime"></el-tab-pane>
        <el-tab-pane label="最高人氣" name="orderNum"></el-tab-pane>
        <el-tab-pane label="評論最多" name="evaluateNum"></el-tab-pane>
      </el-tabs>
      <div class="body" v-infinite-scroll="load" :infinite-scroll-disabled="disabled">
        <!-- 商品列表 -->
        <GoodsItem v-for="good in goodList" :good="good" :key="good.id" />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.bread-container {
  padding: 25px 0;
  color: #666;
}

.sub-container {
  padding: 20px 10px;
  background-color: #fff;

  .body {
    display: flex;
    flex-wrap: wrap;
    padding: 0 10px;
  }
}
</style>
