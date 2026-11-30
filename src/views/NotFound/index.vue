<!-- 404 頁（不是課程內容）：路由都沒對到時顯示 -->
<template>
  <div class="not-found">
    <el-result icon="warning" title="404" sub-title="找不到這個頁面">
      <template #extra>
        <el-button type="primary" @click="$router.push('/')">回首頁</el-button>
      </template>
    </el-result>
  </div>
</template>

<style scoped lang="scss">
.not-found {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f5f5f5;

  :deep(.el-result__title p) {
    font-size: 48px;
    color: $xtxColor;
  }
}
</style>
