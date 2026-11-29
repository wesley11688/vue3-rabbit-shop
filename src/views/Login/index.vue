<!-- 登入頁靜態架構：模板照課程截圖，截圖以外的模板和樣式憑記憶寫，拿到老師原檔後以原檔為準 -->
<script setup>

// 表單校驗（帳號名和密碼）
import { ref } from 'vue'
import { useRouter } from 'vue-router'
// 自己 import ElMessage 時，自動匯入就不會補樣式，CSS 要一起匯入（不 import 的話 ESLint 會報 no-undef）
import { ElMessage } from 'element-plus'
import 'element-plus/theme-chalk/el-message.css'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()
const form = ref({
  // 測試帳號預填，上線前要改回空字串
  account: 'xiaotuxian001',
  password: '123456',
  agree: false
})

// 準備規則對象
const rules = {
  account: [
    { required: true, message: '請輸入帳號名稱', trigger: 'blur' },
    { min: 6, message: '帳號名至少6個字元', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '請輸入密碼', trigger: 'blur' },
    { pattern: /^\S{6,14}$/, message: '密碼必須是 6–14 個字元，不能有空白', trigger: 'blur' }
  ],
  // 勾選框的值是 true/false，required 擋不了 false，要用自訂 validator
  agree: [
    {
      validator: (rule, value, callback) => {
        if (value) {
          callback()
        } else {
          callback(new Error('請勾選同意條款'))
        }
      },
      trigger: 'change'
    }
  ]
}

const formRef = ref(null)

// script setup 裡沒有 $router（那是模板專用），要用 useRouter() 取得
const router = useRouter()

// 防止重複送出：請求還沒回來時按鈕轉圈、不能點（比防抖可靠，後台再慢也不會重複送）
const loading = ref(false)

const login = () => {
  formRef.value.validate(async (valid) => {
    // valid：所有欄位都通過是 true，有任何一個沒過是 false
    console.log(valid)
    if (valid) {
      loading.value = true
      try {
        // 帳密要從表單資料 form 拿；formRef 是 el-form 元件本身，身上沒有 account
        const { account, password } = form.value
        // 要傳物件；加 await，登入失敗時會停在這行，不會跑下面的成功提示和跳轉
        await userStore.getUserInfo({ account, password })
        ElMessage.success('登入成功')
        router.push('/')
      } finally {
        // 成功或失敗都要恢復，不然帳密打錯後按鈕會一直轉圈
        loading.value = false
      }
    }
  })
}
</script>

<template>
  <div>
    <!-- 頭部 -->
    <header class="login-header">
      <div class="container m-top-20">
        <h1 class="logo">
          <RouterLink to="/">小兔鮮</RouterLink>
        </h1>
        <RouterLink class="entry" to="/">
          進入網站首頁
          <i class="iconfont icon-angle-right"></i>
          <i class="iconfont icon-angle-right"></i>
        </RouterLink>
      </div>
    </header>
    <!-- 登入區 -->
    <section class="login-section">
      <div class="wrapper">
        <nav>
          <a href="javascript:;">帳戶登入</a>
        </nav>
        <div class="account-box">
          <div class="form">
            <el-form
            ref="formRef"
             :model="form" 
             :rules="rules"
             label-position="right" label-width="60px" status-icon>
              <el-form-item prop="account" label="帳戶">
                <el-input v-model="form.account" placeholder="請輸入帳戶" />
              </el-form-item>
              <el-form-item prop="password"  label="密碼">
                <el-input v-model="form.password" type="password" placeholder="請輸入密碼"   />
              </el-form-item>
              <el-form-item prop="agree" label-width="22px">
                <el-checkbox v-model="form.agree" size="large">
                  我已同意隱私條款和服務條款
                </el-checkbox>
              </el-form-item>
              <el-button :loading="loading" @click="login" type="primary" size="large" class="subBtn">點擊登入</el-button>
            </el-form>
          </div>
        </div>
      </div>
    </section>
    <!-- 底部 -->
    <footer class="login-footer">
      <div class="container">
        <p>
          <a href="javascript:;">關於我們</a>
          <a href="javascript:;">幫助中心</a>
          <a href="javascript:;">售後服務</a>
          <a href="javascript:;">配送與驗收</a>
          <a href="javascript:;">商務合作</a>
          <a href="javascript:;">搜尋推薦</a>
          <a href="javascript:;">友情連結</a>
        </p>
        <p>CopyRight &copy; 小兔鮮兒</p>
      </div>
    </footer>
  </div>
</template>

<style scoped lang="scss">
.login-header {
  background: #fff;
  border-bottom: 1px solid #e4e4e4;

  .container {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
  }

  .logo {
    width: 200px;

    a {
      display: block;
      height: 132px;
      width: 100%;
      // logo.png 還沒放進 src/assets/images，先註解掉，不然 Vite 會報錯；圖片放進來再打開這兩行
      // text-indent: -9999px;
      // background: url('@/assets/images/logo.png') no-repeat center 18px / contain;
      line-height: 132px;
      font-size: 32px;
      color: $xtxColor;
    }
  }

  .entry {
    width: 120px;
    margin-bottom: 38px;
    font-size: 16px;

    i {
      font-size: 14px;
      color: $xtxColor;
      letter-spacing: -5px;
    }
  }
}

.login-section {
  // login-bg.png 目前是 Claude 產生的綠色漸層示意圖，拿到課程原圖直接覆蓋同名檔案即可
  background: url('@/assets/images/login-bg.png') no-repeat center / cover;
  height: 488px;
  position: relative;

  .wrapper {
    width: 380px;
    background: #fff;
    position: absolute;
    left: 50%;
    top: 54px;
    transform: translate3d(100px, 0, 0);
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.15);

    nav {
      font-size: 14px;
      height: 55px;
      margin-bottom: 20px;
      border-bottom: 1px solid #f5f5f5;
      display: flex;
      padding: 0 40px;
      text-align: right;
      align-items: center;

      a {
        flex: 1;
        line-height: 1;
        display: inline-block;
        font-size: 18px;
        position: relative;
        text-align: center;
      }
    }
  }
}

.login-footer {
  padding: 30px 0 50px;
  background: #fff;

  p {
    text-align: center;
    color: #999;
    padding-top: 20px;

    a {
      line-height: 1;
      padding: 0 10px;
      color: #999;
      display: inline-block;

      // 從第二個連結開始加左邊的分隔線
      ~ a {
        border-left: 1px solid #ccc;
      }
    }
  }
}

.account-box {
  .form {
    padding: 0 20px 20px 20px;
  }

  .subBtn {
    background: $xtxColor;
    width: 100%;
    color: #fff;
  }
}
</style>
