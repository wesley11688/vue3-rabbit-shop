<!-- 吸頂導覽：依課程講義 LayoutSticky.vue 憑記憶整理，拿到老師原檔後以原檔為準 -->
<script setup>
import { useScroll } from '@vueuse/core'
import { useCategoryStore } from '@/stores/category'

const categoryStore = useCategoryStore()

const { y } = useScroll(window)
</script>

<template>
  <div class="app-header-sticky" :class="{ show: y > 78}">
    <div class="container">
      <!-- logo 圖片還沒放進來，先用文字代替 -->
      <RouterLink class="logo" to="/">小兔鮮</RouterLink>
      <!-- 導覽區域 -->
      <ul class="app-header-nav">
        <li class="home">
          <!-- 首頁用 exact：只有網址剛好是 / 才高亮，不然在分類頁也會亮 -->
          <RouterLink exact-active-class="active" to="/">首頁</RouterLink>
        </li>
        <li v-for="item in categoryStore.categoryList" :key="item.id" class="home">
          <RouterLink active-class="active" :to="`/category/${item.id}`">{{ item.name }}</RouterLink>
        </li>
      </ul>

      <div class="right">
        <RouterLink to="/">品牌</RouterLink>
        <RouterLink to="/">專題</RouterLink>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.app-header-sticky {
  width: 100%;
  height: 80px;
  position: fixed;
  left: 0;
  top: 0;
  z-index: 999;
  background-color: #fff;
  border-bottom: 1px solid #e4e4e4;
  // 關鍵樣式
  // 狀態一：往上平移自身高度 + 完全透明
  transform: translateY(-100%);
  opacity: 0;

  // 狀態二：移除平移 + 完全不透明
  &.show {
    transition: all 0.3s linear;
    transform: none;
    opacity: 1;
  }

  .container {
    display: flex;
    align-items: center;
  }

  .logo {
    width: 200px;
    height: 80px;
    // logo 圖片：等 src/assets/images/logo.png 放進來，再打開下面兩行、刪掉 line-height 和 color
    // background: url('@/assets/images/logo.png') no-repeat right 2px;
    // background-size: 160px auto;
    line-height: 80px;
    color: $xtxColor;
  }

  .right {
    width: 220px;
    display: flex;
    text-align: center;
    padding-left: 40px;
    border-left: 2px solid $xtxColor;

    a {
      width: 38px;
      margin-right: 40px;
      font-size: 16px;
      line-height: 1;

      &:hover {
        color: $xtxColor;
      }
    }
  }
}

.app-header-nav {
  width: 820px;
  display: flex;
  padding-left: 40px;
  position: relative;
  z-index: 998;

  li {
    margin-right: 40px;
    width: 38px;
    text-align: center;

    a {
      font-size: 16px;
      line-height: 32px;
      height: 32px;
      display: inline-block;

      &:hover {
        color: $xtxColor;
        border-bottom: 1px solid $xtxColor;
      }
    }

    .active {
      color: $xtxColor;
      border-bottom: 1px solid $xtxColor;
    }
  }
}
</style>
