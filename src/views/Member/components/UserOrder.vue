<!-- 我的訂單：課程的靜態模板，Claude 憑記憶寫，拿到老師原檔後以原檔為準 -->
<script setup>
import { getUserOrder } from '@/apis/order'
import { ref , onMounted } from 'vue'

// tab 列表
const tabTypes = [
  { name: 'all', label: '全部訂單' },
  { name: 'unpay', label: '待付款' },
  { name: 'deliver', label: '待出貨' },
  { name: 'receive', label: '待收貨' },
  { name: 'comment', label: '待評價' },
  { name: 'complete', label: '已完成' },
  { name: 'cancel', label: '已取消' },
]
// 訂單列表（下一步改成呼叫介面取得）
const orderList = ref([])

const params = ref({
  orderState: 0, // 訂單狀態，0 是全部
  page: 1,       // 第幾頁
  pageSize: 2    // 每頁幾筆
})

const total = ref(0)
const loading = ref(false) // 載入中，介面約 6 秒才回應
const getOrderList = async() =>{
  loading.value = true
  try {
    const res = await getUserOrder(params.value)
    orderList.value = res.result.items // result 是 { counts, page, items }，訂單陣列在 items
    total.value = res.result.counts // counts 是訂單總筆數
  } finally {
    loading.value = false
  }
}

const tabChange = (type) =>{
  params.value.orderState = type
  getOrderList()
}

const pageChange = (page) =>{
  params.value.page = page
  getOrderList()
}

// 訂單狀態數字轉成中文（影片函式名拼成 fomartPayState）
const formatPayState = (payState) => {
  const stateMap = {
    1: '待付款',
    2: '待出貨',
    3: '待收貨',
    4: '待評價',
    5: '已完成',
    6: '已取消'
  }
  return stateMap[payState]
}

onMounted(() => {
  getOrderList()
})
</script>

<template>
  <div class="order-container">
    <!-- tab-change 是 el-tabs 的事件；pane 沒設 name 時會傳索引 0~6，剛好對應 orderState -->
    <el-tabs @tab-change="tabChange">
      <!-- tab 切換 -->
      <el-tab-pane v-for="item in tabTypes" :key="item.name" :label="item.label" />

      <div class="main-container" v-loading="loading">
        <!-- 載入中不顯示空狀態，避免先閃出「目前沒有訂單」 -->
        <div class="holder-container" v-if="!loading && orderList.length === 0">
          <el-empty description="目前沒有訂單" />
        </div>
        <div v-else>
          <!-- 訂單列表 -->
          <div class="order-item" v-for="order in orderList" :key="order.id">
            <div class="head">
              <span>下單時間：{{ order.createTime }}</span>
              <span>訂單編號：{{ order.id }}</span>
              <!-- 未付款，倒數時間還有 -->
              <span class="down-time" v-if="order.orderState === 1">
                <i class="iconfont icon-down-time"></i>
                <b>付款截止：{{ order.countdown }}</b>
              </span>
            </div>
            <div class="body">
              <div class="column goods">
                <ul>
                  <li v-for="item in order.skus" :key="item.id">
                    <a class="image" href="javascript:;">
                      <img :src="item.image" alt="" />
                    </a>
                    <div class="info">
                      <p class="name ellipsis-2">{{ item.name }}</p>
                      <p class="attr ellipsis">
                        <span>{{ item.attrsText }}</span>
                      </p>
                    </div>
                    <div class="price">NT${{ item.realPay?.toFixed(2) }}</div>
                    <div class="count">x{{ item.quantity }}</div>
                  </li>
                </ul>
              </div>
              <div class="column state">
                <p>{{ formatPayState(order.orderState) }}</p>
                <p v-if="order.orderState === 3">
                  <a href="javascript:;" class="green">查看物流</a>
                </p>
                <p v-if="order.orderState === 4">
                  <a href="javascript:;" class="green">評價商品</a>
                </p>
                <p v-if="order.orderState === 5">
                  <a href="javascript:;" class="green">查看評價</a>
                </p>
              </div>
              <div class="column amount">
                <p class="red">NT${{ order.payMoney?.toFixed(2) }}</p>
                <p>（含運費：NT${{ order.postFee?.toFixed(2) }}）</p>
                <p>線上付款</p>
              </div>
              <div class="column action">
                <el-button v-if="order.orderState === 1" type="primary" size="small">
                  立即付款
                </el-button>
                <el-button v-if="order.orderState === 3" type="primary" size="small">
                  確認收貨
                </el-button>
                <p><a href="javascript:;">查看詳情</a></p>
                <p v-if="[2, 3, 4, 5].includes(order.orderState)">
                  <a href="javascript:;">再次購買</a>
                </p>
                <p v-if="[4, 5].includes(order.orderState)">
                  <a href="javascript:;">申請售後</a>
                </p>
                <el-button v-if="order.orderState === 1" type="info" size="small">
                  取消訂單
                </el-button>
              </div>
            </div>
          </div>
          <!-- 分頁 -->
          <div class="pagination-container">
            <el-pagination @current-change="pageChange" :total="total" :page-size="params.pageSize" background layout="prev, pager, next" />
          </div>
        </div>
      </div>
    </el-tabs>
  </div>
</template>

<style scoped lang="scss">
.order-container {
  padding: 10px 20px;

  .pagination-container {
    display: flex;
    justify-content: center;
  }

  .main-container {
    min-height: 500px;

    .holder-container {
      min-height: 500px;
      display: flex;
      justify-content: center;
      align-items: center;
    }
  }
}

.order-item {
  margin-bottom: 20px;
  border: 1px solid #f5f5f5;

  .head {
    height: 50px;
    line-height: 50px;
    background: #f5f5f5;
    padding: 0 20px;
    overflow: hidden;

    span {
      margin-right: 20px;

      &.down-time {
        margin-right: 0;
        float: right;

        i {
          vertical-align: middle;
          margin-right: 3px;
        }

        b {
          vertical-align: middle;
          font-weight: normal;
        }
      }
    }

    .del {
      margin-right: 0;
      float: right;
      color: #999;
    }
  }

  .body {
    display: flex;
    align-items: stretch;

    .column {
      border-left: 1px solid #f5f5f5;
      text-align: center;
      padding: 20px;

      > p {
        padding-top: 10px;
      }

      &:first-child {
        border-left: none;
      }

      &.goods {
        flex: 1;
        padding: 0;
        align-self: center;

        ul {
          li {
            border-bottom: 1px solid #f5f5f5;
            padding: 10px;
            display: flex;

            &:last-child {
              border-bottom: none;
            }

            .image {
              width: 70px;
              height: 70px;
              border: 1px solid #f5f5f5;
            }

            .info {
              width: 220px;
              text-align: left;
              padding: 0 10px;

              p {
                margin-bottom: 5px;

                &.name {
                  height: 38px;
                }

                &.attr {
                  color: #999;
                  font-size: 12px;

                  span {
                    margin-right: 5px;
                  }
                }
              }
            }

            .price {
              width: 100px;
            }

            .count {
              width: 80px;
            }
          }
        }
      }

      &.state {
        width: 120px;

        .green {
          color: $xtxColor;
        }
      }

      &.amount {
        width: 200px;

        .red {
          color: $priceColor;
        }
      }

      &.action {
        width: 140px;

        a {
          display: block;

          &:hover {
            color: $xtxColor;
          }
        }
      }
    }
  }
}
</style>
