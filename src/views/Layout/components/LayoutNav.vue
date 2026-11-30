<!-- 頂部通欄：依課程靜態結構憑記憶整理，拿到老師原檔後以原檔為準 -->
<script setup>
import { useUserStore } from '@/stores/user'
import { useRouter } from 'vue-router'

const router = useRouter()
const userStore = useUserStore()

const confirm = () =>{
  // 清空使用者資料和購物車
  userStore.clearUserInfo()
  router.push('/login')
}
</script>

<template>
  <nav class="app-topnav">
    <div class="container">
      <ul>
        <!-- 有 token 代表已登入 -->
        <template v-if="userStore.userinfo.token">
          <li>
            <a href="javascript:;"><i class="iconfont icon-user"></i>{{ userStore.userinfo.account }}</a>
          </li>
          <li>
            <el-popconfirm @confirm="confirm" title="確認退出嗎?" confirm-button-text="確認" cancel-button-text="取消">
              <template #reference>
                <a href="javascript:;">退出登錄</a>
              </template>
            </el-popconfirm>
          </li>
          <li><a @click="$router.push('/member/order')" href="javascript:;">我的訂單</a></li>
          <li><a @click="$router.push('/member')" href="javascript:;">會員中心</a></li>
        </template>
        <template v-else>
          <li><a @click="$router.push('/login')" href="javascript:;">請先登錄</a></li>
          <li><a href="javascript:;">幫助中心</a></li>
          <li><a href="javascript:;">關於我們</a></li>
        </template>
      </ul>
    </div>
  </nav>
</template>

<style scoped lang="scss">
.app-topnav {
  background: #333;

  ul {
    display: flex;
    height: 53px;
    justify-content: flex-end;
    align-items: center;

    li {
      a {
        padding: 0 15px;
        color: #cdcdcd;
        line-height: 1;
        display: inline-block;

        i {
          font-size: 14px;
          margin-right: 2px;
        }

        &:hover {
          color: $xtxColor;
        }
      }

      ~ li {
        a {
          border-left: 2px solid #666;
        }
      }
    }
  }
}
</style>
