<!-- 結帳頁（訂單頁）：模板和樣式憑記憶寫，拿到老師原檔後以原檔為準 -->
<script setup>
import { getCheckInfoAPI, createOrderAPI } from '@/apis/checkout'
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cartstore'
import { ElMessage } from 'element-plus'
import 'element-plus/theme-chalk/el-message.css'

const router = useRouter()
const cartStore = useCartStore()
const checkInfo = ref({}) // 訂單物件
const curAddress = ref({}) // 地址物件（影片叫 defaultAddress，模板用的是 curAddress，統一用這個名字）

const getCheckInfo = async () => {
  const res = await getCheckInfoAPI()
  checkInfo.value = res.result
  // 從地址列表中找出 isDefault === 0 的預設地址
  const item = checkInfo.value.userAddresses.find((item) => item.isDefault === 0)
  curAddress.value = item
}
const showDialog = ref(false) // 控制切換地址彈出框開關

// 彈出框裡目前點選的地址
const activeAddress = ref({})
const switchAddress = (item) => {
  activeAddress.value = item
}

// 按確定：用點選的地址取代目前地址，關掉彈出框，清空點選狀態
const confirm = () => {
  // 沒點任何地址就按確定，不要把目前地址換成空物件
  if (!activeAddress.value.id) {
    ElMessage.warning('請先點選一個地址')
    return
  }
  curAddress.value = activeAddress.value
  showDialog.value = false
  activeAddress.value = {}
}

// 送出訂單：建立訂單 → 帶著訂單 id 跳到支付頁 → 更新購物車（已下單的商品會從購物車移除）
const createOrder = async () => {
  // 沒有地址時 curAddress 是 undefined，先擋下來，不然 curAddress.value.id 會報錯
  if (!curAddress.value?.id) {
    ElMessage.warning('請先選擇收貨地址')
    return
  }
  const res = await createOrderAPI({
    deliveryTimeType: 1, // 配送時間：1 不限
    payType: 1, // 付款方式：1 線上付款
    payChannel: 1, // 付款管道：1 支付寶
    buyerMessage: '', // 買家留言
    goods: checkInfo.value.goods.map(item => {
      return {
        skuId: item.skuId,
        count: item.count
      }
    }),
    addressId: curAddress.value.id
  })
  const orderId = res.result.id
  router.push({
    path: '/pay',
    query: { id: orderId }
  })
  // 後台已把下單的商品從購物車移除，重新拿最新列表
  cartStore.updateNewList()
}

onMounted(() => {
  getCheckInfo()
})


</script>

<template>
  <div class="xtx-pay-checkout-page">
    <div class="container">
      <div class="wrapper">
        <!-- 收貨地址 -->
        <h3 class="box-title">收貨地址</h3>
        <div class="box-body">
          <div class="address">
            <div class="text">
              <div class="none" v-if="!curAddress">您需要先新增收貨地址才能送出訂單。</div>
              <ul v-else>
                <li><span>收<i />貨<i />人：</span>{{ curAddress.receiver }}</li>
                <li><span>聯絡方式：</span>{{ curAddress.contact }}</li>
                <li><span>收貨地址：</span>{{ curAddress.fullLocation }} {{ curAddress.address }}</li>
              </ul>
            </div>
            <div class="action">
              <!-- 影片的 toggleFlag 這裡叫 showDialog；新增地址的彈出框還沒做 -->
              <el-button @click="showDialog = true" size="large">切換地址</el-button>
              <el-button size="large">新增地址</el-button>
            </div>
          </div>
        </div>
        <!-- 商品資訊 -->
        <h3 class="box-title">商品資訊</h3>
        <div class="box-body">
          <table class="goods">
            <thead>
              <tr>
                <th width="520">商品資訊</th>
                <th width="170">單價</th>
                <th width="170">數量</th>
                <th width="170">小計</th>
                <th width="170">實付</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="i in checkInfo.goods" :key="i.id">
                <td>
                  <a href="javascript:;" class="info">
                    <img :src="i.picture" alt="" />
                    <div class="right">
                      <p>{{ i.name }}</p>
                      <p>{{ i.attrsText }}</p>
                    </div>
                  </a>
                </td>
                <td>NT${{ i.price }}</td>
                <td>{{ i.count }}</td>
                <td>NT${{ i.totalPrice }}</td>
                <td>NT${{ i.totalPayPrice }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <!-- 配送時間 -->
        <h3 class="box-title">配送時間</h3>
        <div class="box-body">
          <a class="my-btn active" href="javascript:;">不限送貨時間：週一至週日</a>
          <a class="my-btn" href="javascript:;">工作日送貨：週一至週五</a>
          <a class="my-btn" href="javascript:;">週末、假日送貨：週六至週日</a>
        </div>
        <!-- 付款方式 -->
        <h3 class="box-title">付款方式</h3>
        <div class="box-body">
          <a class="my-btn active" href="javascript:;">線上付款</a>
          <a class="my-btn" href="javascript:;">貨到付款</a>
          <span style="color: #999">貨到付款需付 5 元手續費</span>
        </div>
        <!-- 金額明細 -->
        <h3 class="box-title">金額明細</h3>
        <div class="box-body">
          <div class="total">
            <dl>
              <dt>商品件數：</dt>
              <dd>{{ checkInfo.summary?.goodsCount }} 件</dd>
            </dl>
            <dl>
              <dt>商品總價：</dt>
              <dd>NT${{ checkInfo.summary?.totalPrice.toFixed(2) }}</dd>
            </dl>
            <dl>
              <dt>運<i></i>費：</dt>
              <dd>NT${{ checkInfo.summary?.postFee.toFixed(2) }}</dd>
            </dl>
            <dl>
              <dt>應付總額：</dt>
              <dd class="price">NT${{ checkInfo.summary?.totalPayPrice.toFixed(2) }}</dd>
            </dl>
          </div>
        </div>
        <!-- 送出訂單 -->
        <div class="submit">
          <el-button @click="createOrder" type="primary" size="large">送出訂單</el-button>
        </div>
      </div>
    </div>
  </div>
  <!-- 切換地址：v-model 綁 showDialog 控制開關 -->
  <el-dialog v-model="showDialog" title="切換收貨地址" width="30%" center>
    <div class="addressWrapper">
      <div :class="{ active: activeAddress.id === item.id }" @click="switchAddress(item)" class="text item" v-for="item in checkInfo.userAddresses" :key="item.id">
        <ul>
          <li><span>收<i />貨<i />人：</span>{{ item.receiver }}</li>
          <li><span>聯絡方式：</span>{{ item.contact }}</li>
          <li><span>收貨地址：</span>{{ item.fullLocation + item.address }}</li>
        </ul>
      </div>
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="showDialog = false">取消</el-button>
        <el-button type="primary" @click="confirm">確定</el-button>
      </span>
    </template>
  </el-dialog>
  <!-- 新增地址 -->
</template>

<style scoped lang="scss">
// 影片用 lighten()，新版 sass 已不建議使用，改用 sass:color 的 color.adjust
@use 'sass:color';

.xtx-pay-checkout-page {
  margin-top: 20px;

  .wrapper {
    background: #fff;
    padding: 0 20px;

    .box-title {
      font-size: 16px;
      font-weight: normal;
      padding-left: 10px;
      line-height: 70px;
      border-bottom: 1px solid #f5f5f5;
    }

    .box-body {
      padding: 20px 0;
    }
  }
}

.address {
  border: 1px solid #f5f5f5;
  display: flex;
  align-items: center;

  .text {
    flex: 1;
    min-height: 90px;
    display: flex;
    align-items: center;

    .none {
      line-height: 90px;
      color: #999;
      text-align: center;
      width: 100%;
    }

    > ul {
      flex: 1;
      padding: 20px;

      li {
        line-height: 30px;

        span {
          color: #999;
          margin-right: 5px;

          > i {
            width: 0.5em;
            display: inline-block;
          }
        }
      }
    }
  }

  .action {
    width: 420px;
    text-align: center;

    .el-button {
      width: 140px;
      height: 46px;
      font-size: 14px;
    }
  }
}

.goods {
  width: 100%;
  border-collapse: collapse;
  border-spacing: 0;

  .info {
    display: flex;
    text-align: left;

    img {
      width: 70px;
      height: 70px;
      margin-right: 20px;
    }

    .right {
      line-height: 24px;

      p {
        &:last-child {
          color: #999;
        }
      }
    }
  }

  tr {
    th {
      background: #f5f5f5;
      font-weight: normal;
    }

    td,
    th {
      text-align: center;
      padding: 20px;
      border-bottom: 1px solid #f5f5f5;

      &:first-child {
        border-left: 1px solid #f5f5f5;
      }

      &:last-child {
        border-right: 1px solid #f5f5f5;
      }
    }
  }
}

.my-btn {
  width: 228px;
  height: 50px;
  border: 1px solid #e4e4e4;
  text-align: center;
  line-height: 48px;
  margin-right: 25px;
  color: #666;
  display: inline-block;

  &.active,
  &:hover {
    border-color: $xtxColor;
  }
}

.total {
  dl {
    display: flex;
    justify-content: flex-end;
    line-height: 50px;

    dt {
      i {
        display: inline-block;
        width: 2em;
      }
    }

    dd {
      width: 240px;
      text-align: right;
      padding-right: 70px;

      &.price {
        font-size: 20px;
        color: $priceColor;
      }
    }
  }
}

.submit {
  text-align: right;
  padding: 60px;
  border-top: 1px solid #f5f5f5;
}

// 切換地址彈出框
.addressWrapper {
  max-height: 500px;
  overflow-y: auto;
}

.text {
  flex: 1;
  min-height: 90px;
  display: flex;
  align-items: center;

  &.item {
    border: 1px solid #f5f5f5;
    margin-bottom: 10px;
    cursor: pointer;

    &.active,
    &:hover {
      border-color: $xtxColor;
      background: color.adjust($xtxColor, $lightness: 50%);
    }

    > ul {
      padding: 10px;
      font-size: 14px;
      line-height: 30px;
    }
  }
}
</style>
