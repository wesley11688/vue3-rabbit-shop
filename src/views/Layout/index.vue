<script setup>
import LayoutNav from './components/LayoutNav.vue'
import LayoutHeader from './components/LayoutHeader.vue'
import LayoutFooter from './components/LayoutFooter.vue'
import LayoutFixed from './components/LayoutFixed.vue'
import { onMounted } from 'vue'
import { useCategoryStore } from '@/stores/category'

// 只在這裡發一次請求，Header 和 Fixed 共用 store 的資料
const categoryStore = useCategoryStore()
onMounted(() => categoryStore.getCategory())
</script>

<template>
  <LayoutFixed />
  <LayoutNav />
  <LayoutHeader />
  <!-- 二級路由出口 -->
  <!-- 添加 key 破壞復用機制，強制銷毀重建（改用 onBeforeRouteUpdate，先註解） -->
  <!-- <router-view :key="$route.fullPath" /> -->
  <router-view></router-view>
  <LayoutFooter />
</template>
