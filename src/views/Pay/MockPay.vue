<!-- 模擬付款頁（不是課程內容，測試用）：LINE Pay、綠界、街口、VISA 共用這一頁
     課程後台只接支付寶，這頁做成台灣付款平台的樣子，按確認付款時呼叫 /pay/mock 讓訂單真的變成已付款
     網址 /mockpay/:platform，platform 用 route.params 取得（是哪一家），訂單 id 用 route.query 帶過來 -->
<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getOrderAPI, getPayMockAPI } from '@/apis/pay'

const route = useRoute()
const router = useRouter()
const orderId = route.query.orderId // 支付頁用 ?orderId= 帶過來

// 四家付款平台的名稱、主色、付款方式文字
const platforms = {
  linepay: { name: 'LINE Pay', color: '#06c755', method: 'LINE Pay 餘額' },
  ecpay: { name: '綠界 ECPay', color: '#00a650', method: '綠界 ATM 虛擬帳號' },
  jkopay: { name: '街口支付', color: '#e60012', method: '街口帳戶餘額' },
  visa: { name: 'VISA', color: '#1a1f71', method: 'VISA 信用卡（測試卡 •••• 4242）' },
}
// 網址的 platform 不在清單裡時，用 LINE Pay
const platform = computed(() => platforms[route.params.platform] || platforms.linepay)

// 取得訂單金額
const payInfo = ref({})
const getPayInfo = async () => {
  const res = await getOrderAPI(orderId)
  payInfo.value = res.result
}

// 確認付款：後台模擬付款成功 → 跳到支付結果頁（和支付寶付完跳回來的網址格式一樣）
const loading = ref(false)
const confirmPay = async () => {
  loading.value = true
  try {
    await getPayMockAPI(orderId)
    // platform：讓結果頁知道付款方式是哪一家
    router.replace({ path: '/paycallback', query: { payResult: 'true', orderId, platform: route.params.platform } })
  } finally {
    // 失敗時攔截器已經跳出錯誤提示，這裡只要恢復按鈕
    loading.value = false
  }
}

// 取消付款：訂單維持未付款，跳到支付結果頁顯示失敗
const cancelPay = () => {
  router.replace({ path: '/paycallback', query: { payResult: 'false', orderId, platform: route.params.platform } })
}

onMounted(() => getPayInfo())
</script>

<template>
  <!-- --brand：各家的主色，樣式裡用 var(--brand) -->
  <div class="mockpay-page" :style="{ '--brand': platform.color }">
    <div class="card">
      <div class="head">
        <span class="logo">{{ platform.name }}</span>
        <span class="mock-tag">模擬付款頁・測試用</span>
      </div>
      <div class="body">
        <p class="shop">小兔鮮兒</p>
        <p class="label">付款金額</p>
        <p class="amount">NT${{ payInfo.payMoney?.toFixed(2) }}</p>
        <dl>
          <dt>訂單編號</dt>
          <dd>{{ orderId }}</dd>
        </dl>
        <dl>
          <dt>付款方式</dt>
          <dd>{{ platform.method }}</dd>
        </dl>
      </div>
      <div class="foot">
        <button class="btn confirm" :disabled="loading" @click="confirmPay">
          {{ loading ? '付款中…' : '確認付款' }}
        </button>
        <button class="btn cancel" :disabled="loading" @click="cancelPay">取消</button>
        <p class="note">這不是真的 {{ platform.name }}，不會扣款；確認付款會把課程後台的訂單改成已付款</p>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.mockpay-page {
  min-height: 100vh;
  background: #f2f3f5;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 16px;
}

.card {
  width: 420px;
  max-width: 100%;
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
}

.head {
  background: var(--brand);
  padding: 20px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;

  .logo {
    color: #fff;
    font-size: 22px;
    font-weight: 700;
    font-family: Arial, sans-serif;
  }

  .mock-tag {
    font-size: 12px;
    color: var(--brand);
    background: #fff;
    border-radius: 10px;
    padding: 2px 10px;
  }
}

.body {
  padding: 28px 24px 8px;
  text-align: center;

  .shop {
    font-size: 16px;
    color: #333;
  }

  .label {
    margin-top: 20px;
    font-size: 14px;
    color: #999;
  }

  .amount {
    font-size: 36px;
    font-weight: 700;
    color: #111;
    margin: 4px 0 24px;
  }

  dl {
    display: flex;
    justify-content: space-between;
    padding: 12px 0;
    border-top: 1px solid #eee;
    font-size: 14px;

    dt {
      color: #999;
      flex-shrink: 0;
    }

    dd {
      color: #333;
      word-break: break-all;
      margin-left: 16px;
    }
  }
}

.foot {
  padding: 16px 24px 24px;

  .btn {
    display: block;
    width: 100%;
    height: 48px;
    border-radius: 24px;
    font-size: 16px;
    cursor: pointer;
    border: none;

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  }

  .confirm {
    background: var(--brand);
    color: #fff;
  }

  .cancel {
    margin-top: 12px;
    background: #fff;
    color: #666;
    border: 1px solid #ddd;
  }

  .note {
    margin-top: 16px;
    font-size: 12px;
    color: #999;
    text-align: center;
    line-height: 1.6;
  }
}
</style>
