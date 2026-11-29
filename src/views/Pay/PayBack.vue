<!-- 支付結果頁：模板照課程截圖，樣式憑記憶寫，拿到老師原檔後以原檔為準 -->
<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { getOrderAPI } from '@/apis/pay'

const route = useRoute()
const orderInfo = ref({})

const getOrderInfo = async () => {
  // 模擬頁跳過來時帶的是 ?orderId=（支付頁是 ?id=，名字不一樣）
  const res = await getOrderAPI(route.query.orderId)
  orderInfo.value = res.result
}
onMounted(() => getOrderInfo())

// 付款方式：模擬頁跳過來時用 ?platform= 帶是哪一家（後台只記 payChannel 1，分不出來）
const platformNames = { linepay: 'LINE Pay', ecpay: '綠界 ECPay', jkopay: '街口支付', visa: 'VISA' }
const platformName = computed(() => platformNames[route.query.platform] || 'LINE Pay')
</script>

<template>
  <div class="xtx-pay-page">
    <div class="container">
      <!-- 支付結果 -->
      <div class="pay-result">
        <span v-if="$route.query.payResult === 'true'" class="iconfont icon-queren2 green"></span>
        <span v-else class="iconfont icon-shanchu red"></span>
        <p class="tit">支付{{ $route.query.payResult === 'true' ? '成功' : '失敗' }}</p>
        <p class="tip">我們將盡快為您出貨，收貨期間請保持手機暢通</p>
        <!-- 影片是支付寶，這裡改成 LINE Pay；金額符號改成新台幣 NT$（數字沒換算） -->
        <!-- 付款方式看選了哪一家（模擬頁帶來的 ?platform=），不是看成功或失敗 -->
        <p>付款方式：<span>{{ platformName }}</span></p>
        <!-- 金額用後台訂單的 payMoney；資料回來前 orderInfo 是空物件，要加 ?. -->
        <p>付款金額：<span>NT${{ orderInfo.payMoney?.toFixed(2) }}</span></p>
        <div class="btn">
          <el-button @click="$router.go(-1)" type="primary" style="margin-right: 20px">查看訂單</el-button>
          <!-- 首頁的路由是 '/'，沒有 /home -->
          <el-button @click="$router.push('/')">回到首頁</el-button>
        </div>
        <p class="alert">
          <span class="iconfont icon-tip"></span>
          溫馨提示：小兔鮮兒不會以訂單異常、系統升級為由，要求您點擊任何網址連結進行退款操作，保護資產、謹慎操作。
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.pay-result {
  padding: 100px 0;
  background: #fff;
  text-align: center;
  margin-top: 20px;

  > .iconfont {
    font-size: 100px;
  }

  .green {
    color: #1dc779;
  }

  .red {
    color: $priceColor;
  }

  .tit {
    font-size: 24px;
  }

  .tip {
    color: #999;
  }

  p {
    line-height: 40px;
    font-size: 16px;
  }

  .btn {
    margin-top: 50px;
  }

  .alert {
    font-size: 12px;
    color: #999;
    margin-top: 50px;
  }
}
</style>
