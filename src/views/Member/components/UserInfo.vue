<!-- 個人中心：課程的靜態模板，Claude 憑記憶寫，拿到老師原檔後以原檔為準 -->
<script setup>
// 下一步：從 userStore 取使用者資料、呼叫「猜你喜歡」介面
import { useUserStore } from '@/stores/user'
import { getLikeListAPI } from '@/apis/user'
import { ref , onMounted } from 'vue'
import GoodsItem from '@/views/Home/components/GoodsItem.vue'
const userStore = useUserStore()

const likeList = ref([])

const getLikeList = async() =>{
 const res = await getLikeListAPI({limit:4})
 likeList.value = res.result
 console.log(likeList)
}

onMounted(() => {
  getLikeList()
})
</script>

<template>
  <div class="home-overview">
    <!-- 使用者資訊 -->
    <div class="user-meta">
      <div class="avatar">
        <!-- 之後改成 userStore.userInfo?.avatar -->
        <img :src="userStore.userinfo?.avatar" alt="" />
      </div>
      <!-- 之後改成 userStore.userInfo?.account -->
      <h4>{{ userStore.userinfo?.account }}</h4>
    </div>
    <div class="item">
      <a href="javascript:;">
        <span class="iconfont icon-hy"></span>
        <p>會員中心</p>
      </a>
      <a href="javascript:;">
        <span class="iconfont icon-aq"></span>
        <p>安全設定</p>
      </a>
      <a href="javascript:;">
        <span class="iconfont icon-dw"></span>
        <p>地址管理</p>
      </a>
    </div>
  </div>
  <div class="like-container">
    <div class="home-panel">
      <div class="header">
        <h4>猜你喜歡</h4>
      </div>
      <div class="goods-list">
      <GoodsItem v-for="good in likeList" :key="good.id" :good="good" />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.home-overview {
  height: 132px;
  // 課程用 center-bg.png 當背景，圖片還沒有，先用綠色漸層代替
  background: linear-gradient(90deg, #27ba9b, #1d9b80);
  display: flex;

  .user-meta {
    flex: 1;
    display: flex;
    align-items: center;

    .avatar {
      width: 85px;
      height: 85px;
      border-radius: 50%;
      overflow: hidden;
      margin-left: 60px;
      background-color: #fff;

      img {
        width: 100%;
        height: 100%;
      }
    }

    h4 {
      padding-left: 26px;
      font-size: 18px;
      font-weight: normal;
      color: white;
    }
  }

  .item {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: space-around;

    a {
      color: white;
      font-size: 16px;
      text-align: center;

      .iconfont {
        font-size: 32px;
      }

      p {
        line-height: 32px;
      }
    }
  }
}

.like-container {
  margin-top: 20px;
  border-radius: 4px;
  background-color: #fff;
}

.home-panel {
  background-color: #fff;
  padding: 0 20px;
  margin-top: 20px;
  height: 400px;

  .header {
    height: 66px;
    border-bottom: 1px solid #f5f5f5;
    padding: 18px 0;
    display: flex;
    justify-content: space-between;
    align-items: baseline;

    h4 {
      font-size: 22px;
      font-weight: 400;
    }
  }

  .goods-list {
    display: flex;
    justify-content: space-around;
  }
}
</style>
