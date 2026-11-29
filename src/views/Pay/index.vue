<!-- 支付頁：模板和樣式憑記憶寫，拿到老師原檔後以原檔為準 -->
<script setup>
import {getOrderAPI} from '@/apis/pay'
import {ref, onMounted} from 'vue'
import { useRoute } from 'vue-router'
// composables 資料夾沒有 index.js，要寫到檔名
import { useCountDown } from '@/composables/useCountDown'

const {formatTime, start } = useCountDown() // 倒數計時器
const route = useRoute()
// 訂單 id：route.query.id
const payInfo = ref({}) // 付款資訊（之後用訂單 id 向後台取得）

// 課程原本的支付地址：跳到後台的支付寶沙箱付款頁，付完再回到 backURL
// 共用沙箱帳號餘額不足付不了款，改用模擬付款頁（/mockpay/:platform），這段先註解保留，要用時打開並綁回按鈕的 :href="payUrl"
// 影片的 baseURL 用 http，這裡跟 axios 一樣改用 https（http 會被 301 轉址）
// const baseURL = 'https://pcapi-xiaotuxian-front-devtest.itheima.net/'
// 影片用 127.0.0.1，這裡改 localhost：localStorage 依網址分開，回到 127.0.0.1 會讀不到登入資料
// const backURL = 'http://localhost:5173/paycallback'
// 回跳網址當參數放進網址，要先編碼（: / 等特殊字元）
// const redirectUrl = encodeURIComponent(backURL)
// const payUrl = `${baseURL}pay/aliPay?orderId=${route.query.id}&redirect=${redirectUrl}`

const getPayInfo = async() =>{
  const res = await getOrderAPI(route.query.id)
  payInfo.value = res.result
  // 拿到訂單的剩餘秒數（countdown）才開始倒數
  start(res.result.countdown)
}

onMounted(() => {
  getPayInfo()
})
</script>

<template>
  <div class="xtx-pay-page">
    <div class="container">
      <!-- 付款資訊 -->
      <div class="pay-info">
        <span class="icon iconfont icon-queren2"></span>
        <div class="tip">
          <p>訂單送出成功！請盡快完成付款。</p>
          <p>付款剩餘 <span>{{ formatTime }}</span>，超時後將取消訂單</p>
        </div>
        <div class="amount">
          <span>應付總額：</span>
          <span>NT${{ payInfo.payMoney?.toFixed(2) }}</span>
        </div>
      </div>
      <!-- 付款方式 -->
      <div class="pay-type">
        <p class="head">選擇以下付款方式</p>
        <div class="item">
          <p>付款平台</p>
          <!-- 影片是微信、支付寶的圖片按鈕，這裡改成台灣的付款平台 -->
          <!-- 圖片是 Claude 產生的 SVG 示意圖（src/assets/images/pay），拿到官方 logo 直接覆蓋 -->
          <!-- 四家都跳到模擬付款頁（測試用）：路徑帶哪一家（params），問號帶訂單 id（query） -->
          <RouterLink class="btn" :to="{ path: '/mockpay/linepay', query: { orderId: route.query.id } }">
            <img src="@/assets/images/pay/linepay.svg" alt="LINE Pay" />
          </RouterLink>
          <RouterLink class="btn" :to="{ path: '/mockpay/ecpay', query: { orderId: route.query.id } }">
            <img src="@/assets/images/pay/ecpay.svg" alt="綠界 ECPay" />
          </RouterLink>
          <RouterLink class="btn" :to="{ path: '/mockpay/jkopay', query: { orderId: route.query.id } }">
            <img src="@/assets/images/pay/jkopay.svg" alt="街口支付" />
          </RouterLink>
          <RouterLink class="btn" :to="{ path: '/mockpay/visa', query: { orderId: route.query.id } }">
            <img src="@/assets/images/pay/visa.svg" alt="VISA" />
          </RouterLink>
        </div>
        <div class="item">
          <p>付款方式</p>
          <a class="btn" href="javascript:;">台灣銀行</a>
          <a class="btn" href="javascript:;">國泰世華</a>
          <a class="btn" href="javascript:;">中國信託</a>
          <a class="btn" href="javascript:;">玉山銀行</a>
          <a class="btn" href="javascript:;">台北富邦</a>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.xtx-pay-page {
  margin-top: 20px;
}

.pay-info {
  background: #fff;
  display: flex;
  align-items: center;
  height: 240px;
  padding: 0 80px;

  .icon {
    font-size: 80px;
    color: #1dc779;
  }

  .tip {
    padding-left: 10px;
    flex: 1;

    p {
      &:first-child {
        font-size: 20px;
        margin-bottom: 5px;
      }

      &:last-child {
        color: #999;
        font-size: 16px;
      }
    }
  }

  .amount {
    span {
      &:first-child {
        font-size: 16px;
        color: #999;
      }

      &:last-child {
        color: $priceColor;
        font-size: 20px;
      }
    }
  }
}

.pay-type {
  margin-top: 20px;
  background-color: #fff;
  padding-bottom: 70px;

  p {
    line-height: 70px;
    height: 70px;
    padding-left: 30px;
    font-size: 16px;

    &.head {
      border-bottom: 1px solid #f5f5f5;
    }
  }

  .btn {
    width: 150px;
    height: 50px;
    border: 1px solid #e4e4e4;
    text-align: center;
    line-height: 48px;
    margin-left: 30px;
    color: #666;
    display: inline-block;

    &.active,
    &:hover {
      border-color: $xtxColor;
    }

    // 付款平台的 logo 圖片：在按鈕裡垂直置中
    img {
      height: 32px;
      vertical-align: middle;
    }
  }
}
</style>
