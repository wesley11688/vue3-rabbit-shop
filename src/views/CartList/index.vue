<!-- 購物車列表頁：靜態模板和樣式憑記憶寫，拿到老師原檔後以原檔為準 -->
<script setup>

import { useCartStore } from '@/stores/cartstore'

// 列表資料改從 cartStore.cartList 拿
const cartStore = useCartStore()

// 單選：@change 只會傳 selected，所以模板用箭頭函式把 i 一起傳進來
const singchange = (i, selected) => {
  cartStore.singleCheck(i.skuId, selected)
}

// 全選
const allCheck = (selected) => {
  cartStore.allCheck(selected)
}
</script>

<template>
  <div class="xtx-cart-page">
    <div class="container">
      <div class="cart">
        <table>
          <thead>
            <tr>
              <th width="120">
                <!-- 全選框：勾選狀態跟著 isAll，點了呼叫 allCheck -->
                <el-checkbox :model-value="cartStore.isAll" @change="allCheck" />
              </th>
              <th width="400">商品資訊</th>
              <th width="220">單價</th>
              <th width="180">數量</th>
              <th width="180">小計</th>
              <th width="140">操作</th>
            </tr>
          </thead>
          <!-- 商品列表 -->
          <tbody>
            <tr v-for="i in cartStore.cartList" :key="i.skuId">
              <td>
                <!-- 後台回 isEffective: false 是失效商品，結帳會被排除，不讓它勾選（本地購物車沒有這個欄位，所以只判斷 === false） -->
                <el-checkbox
                  :model-value="i.selected"
                  :disabled="i.isEffective === false"
                  @change="(selected) => singchange(i, selected)"
                />
              </td>
              <td>
                <div class="goods">
                  <RouterLink to="/"><img :src="i.picture" alt="" /></RouterLink>
                  <div>
                    <p class="name ellipsis">
                      {{ i.name }}
                    </p>
                    <p v-if="i.isEffective === false" class="invalid">已失效，無法結帳</p>
                  </div>
                </div>
              </td>
              <td class="tc">
                <p>NT${{ i.price }}</p>
              </td>
              <td class="tc">
                <el-input-number v-model="i.count" />
              </td>
              <td class="tc">
                <p class="f16 red">NT${{ (i.price * i.count).toFixed(2) }}</p>
              </td>
              <td class="tc">
                <p>
                  <el-popconfirm title="確認刪除嗎？" confirm-button-text="確認" cancel-button-text="取消" @confirm="cartStore.delCart(i.skuId)">
                    <template #reference>
                      <a href="javascript:;">刪除</a>
                    </template>
                  </el-popconfirm>
                </p>
              </td>
            </tr>
            <!-- 購物車沒有商品時顯示 -->
            <tr v-if="cartStore.cartList.length === 0">
              <td colspan="6">
                <div class="cart-none">
                  <el-empty description="購物車列表為空">
                    <el-button type="primary" @click="$router.push('/')">隨便逛逛</el-button>
                  </el-empty>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <!-- 操作欄 -->
      <div class="action">
        <div class="batch">
          共 {{ cartStore.allCount }} 件商品，已選擇 {{ cartStore.selectedCount }} 件，商品合計：
          <span class="red">NT$ {{ cartStore.selectedPrice.toFixed(2) }} </span>
        </div>
        <div class="total">
          <el-button size="large" type="primary" @click="$router.push('/checkout')">下單結算</el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.xtx-cart-page {
  margin-top: 20px;

  .cart {
    background: #fff;
    color: #666;

    table {
      border-spacing: 0;
      border-collapse: collapse;
      line-height: 24px;

      th,
      td {
        padding: 10px;
        border-bottom: 1px solid #f5f5f5;

        &:first-child {
          text-align: left;
          padding-left: 30px;
          color: #999;
        }
      }

      th {
        font-size: 16px;
        font-weight: normal;
        line-height: 50px;
      }
    }
  }

  .cart-none {
    text-align: center;
    padding: 120px 0;
    background: #fff;

    p {
      color: #999;
      padding: 20px 0;
    }
  }

  .tc {
    text-align: center;

    a {
      color: $xtxColor;
    }
  }

  .red {
    color: $priceColor;
  }

  .green {
    color: $xtxColor;
  }

  .f16 {
    font-size: 16px;
  }

  .goods {
    display: flex;
    align-items: center;

    img {
      width: 100px;
      height: 100px;
    }

    > div {
      width: 280px;
      font-size: 16px;
      padding-left: 10px;

      .attr {
        font-size: 14px;
        color: #999;
      }

      // 失效商品的提示
      .invalid {
        font-size: 14px;
        color: $priceColor;
      }
    }
  }

  .action {
    display: flex;
    background: #fff;
    margin-top: 20px;
    height: 80px;
    align-items: center;
    font-size: 16px;
    justify-content: space-between;
    padding: 0 30px;

    .batch {
      a {
        margin-left: 20px;
      }
    }

    .red {
      font-size: 18px;
      margin-right: 20px;
      font-weight: bold;
    }
  }
}
</style>
