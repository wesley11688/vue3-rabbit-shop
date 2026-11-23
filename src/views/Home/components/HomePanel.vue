<!-- 首頁面板通用元件：依課程靜態模板憑記憶整理，拿到老師原檔後以原檔為準 -->
<script setup>
defineProps({
  title:{
    type:String,
  },
  subTitle:{
    type:String,
  }
})
</script>

<template>
  <div class="home-panel">
    <div class="container">
      <div class="head">
        <!-- 主標題和副標題 -->
        <h3>{{ title  }}<small>{{ subTitle }}</small></h3>
      </div>
      <!-- 主體內容區域 -->
      <div>
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.home-panel {
  background-color: #fff;

  .head {
    padding: 40px 0;
    display: flex;
    align-items: flex-end;

    h3 {
      flex: 1;
      font-size: 32px;
      font-weight: normal;
      margin-left: 6px;
      height: 35px;
      line-height: 35px;

      small {
        font-size: 16px;
        color: #999;
        margin-left: 20px;
      }
    }
  }
}
</style>
