<!-- 會員中心：模板照課程截圖，樣式第 34 行以後憑記憶寫，拿到老師原檔後以原檔為準 -->
<script setup>
</script>

<template>
  <div class="container">
    <div class="xtx-member-aside">
      <div class="user-manage">
        <h4>我的帳戶</h4>
        <div class="links">
          <RouterLink to="/member/user">個人中心</RouterLink>
        </div>
        <h4>交易管理</h4>
        <div class="links">
          <RouterLink to="/member/order">我的訂單</RouterLink>
        </div>
      </div>
    </div>
    <div class="article">
      <!-- 三級路由的掛載點 -->
      <RouterView />
    </div>
  </div>
</template>

<style scoped lang="scss">
.container {
  display: flex;
  padding-top: 20px;

  .xtx-member-aside {
    width: 220px;
    margin-right: 20px;
    border-radius: 2px;
    background-color: #fff;
    min-height: 500px;

    .user-manage {
      background-color: #fff;
      padding-left: 40px;
      padding-top: 20px;

      h4 {
        font-size: 18px;
        font-weight: 400;
        padding-bottom: 10px;
        border-bottom: 1px solid #f6f6f6;
      }

      .links {
        padding: 20px 0 10px 0;
      }

      a {
        display: block;
        line-height: 1;
        padding: 15px 0;
        font-size: 14px;
        color: #666;

        // 目前所在的頁面、滑過時變主色
        &:hover,
        &.router-link-exact-active {
          color: $xtxColor;
        }
      }
    }
  }

  .article {
    width: 1000px;
    background-color: #fff;
  }
}
</style>
