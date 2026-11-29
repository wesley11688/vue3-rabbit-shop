<!-- 商品詳情頁：依課程畫面整理，畫面以外的模板和樣式憑記憶寫，拿到老師原檔後以原檔為準 -->
<script setup>
import {getDetail} from '@/apis/detail'
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import DetailHot from './components/DetailHot.vue'
import { ElMessage } from 'element-plus'
import 'element-plus/theme-chalk/el-message.css'
import { useCartStore } from '@/stores/cartstore'

const cartStore = useCartStore()

const good = ref({})

const route = useRoute()

const getGoods = async () => {
  const res = await getDetail(route.params.id)
  good.value = res.result
  }

onMounted(() => {
  getGoods()
})

let skuobj = {}
// sku 規格選擇改變時觸發（每種規格都選好才有完整資料，否則是空物件）
const skuChange = (sku) => {
  console.log(sku)
  skuobj = sku
}

// 購買數量（el-input-number 用 v-model 雙向綁定）
const count = ref(1)
const countChange = (value) => {
  console.log(value)
}

const addcount = () =>{
  if(skuobj.skuId){
    // 規格已選好，呼叫 action 把商品加入購物車
    cartStore.addCart({
      id: good.value.id, // 商品 id
      name: good.value.name, // 商品名稱
      picture: good.value.mainPictures[0], // 圖片
      price: good.value.price, // 最新價格
      count: count.value, // 商品數量
      skuId: skuobj.skuId, // skuId
      attrsText: skuobj.specsText, // 商品規格文字
      selected: true // 商品是否選中
    })
  }else{
    ElMessage.error('請選擇規格')
  }
}

</script>

<template>
  <div class="xtx-goods-page">
    <!-- 資料回來（good.details 有值）才渲染，避免讀到 undefined 報錯 -->
    <div class="container" v-if="good.details">
      <div class="bread-container">
        <el-breadcrumb separator=">">
          <el-breadcrumb-item :to="{ path: '/' }">首頁</el-breadcrumb-item>
          <!-- categories[1] 是一級分類，[0] 是二級分類 -->
          <el-breadcrumb-item :to="{ path: `/category/${good.categories[1].id}` }">{{ good.categories[1].name  }}</el-breadcrumb-item>
          <el-breadcrumb-item :to="{ path: `/category/sub/${good.categories[0].id}`}">{{ good.categories[0].name  }}</el-breadcrumb-item>
          <el-breadcrumb-item>抓絨保暖，毛毛蟲兒童運動鞋</el-breadcrumb-item>
        </el-breadcrumb>
      </div>
      <!-- 商品資訊 -->
      <div class="info-container">
        <div>
          <div class="goods-info">
            <div class="media">
              <!-- 圖片預覽區 -->
              <!-- XtxImageView、XtxSku 已在 main.js 全域註冊，不用 import -->
              <XtxImageView :image-list="good.mainPictures" />

              <!-- 統計數量 -->
              <ul class="goods-sales">
                <li>
                  <p>銷量人氣</p>
                  <p>{{ good.salesCount }}</p>
                  <p><i class="iconfont icon-task-filling"></i>銷量人氣</p>
                </li>
                <li>
                  <p>商品評價</p>
                  <p>{{ good.commentCount  }}</p>
                  <p><i class="iconfont icon-comment-filling"></i>查看評價</p>
                </li>
                <li>
                  <p>收藏人氣</p>
                  <p>{{ good.collectCount }}</p>
                  <p><i class="iconfont icon-favorite-filling"></i>收藏商品</p>
                </li>
                <li>
                  <p>品牌資訊</p>
                  <!-- 有些商品 brand 是 null，用 ?. 避免報錯 -->
                  <p>{{ good.brand?.name }}</p>
                  <p><i class="iconfont icon-dynamic-filling"></i>品牌主頁</p>
                </li>
              </ul>
            </div>
            <div class="spec">
              <!-- 商品資訊區 -->
              <p class="g-name"> {{ good.name }}</p>
              <p class="g-desc">{{ good.desc }}</p>
              <p class="g-price">
                <!-- 第一個是現價（紅色大字），第二個是原價（劃線） -->
                <span>{{ good.price }}</span>
                <span>{{ good.oldPrice }}</span>
              </p>
              <div class="g-service">
                <dl>
                  <dt>促銷</dt>
                  <dd>12 月好物放送，App 領券購買直降 120 元</dd>
                </dl>
                <dl>
                  <dt>服務</dt>
                  <dd>
                    <span>無憂退貨</span>
                    <span>快速退款</span>
                    <span>免費包郵</span>
                    <a href="javascript:;">了解詳情</a>
                  </dd>
                </dl>
              </div>
              <!-- sku 元件 -->
              <XtxSku :goods="good" @change="skuChange" />

              <!-- 數量控制項 -->
              <el-input-number v-model="count"  @change="countChange" />

              <!-- 按鈕元件 -->
              <div>
                <el-button @click="addcount" size="large" class="btn">加入購物車</el-button>
              </div>
            </div>
          </div>
          <div class="goods-footer">
            <div class="goods-article">
              <!-- 商品詳情 -->
              <div class="goods-tabs">
                <nav>
                  <a>商品詳情</a>
                </nav>
                <div class="goods-detail">
                  <!-- 屬性 -->
                  <ul class="attrs">
                    <li v-for="item in good.details.properties" :key="item.value">
                      <span class="dt">{{ item.name }}</span>
                      <span class="dd">{{ item.value }}</span>
                    </li>
                  </ul>
                  <!-- 圖片：v-for 要加 key，不然 ESLint 會報錯 -->
                  <img v-for="img in good.details.pictures" :key="img" :src="img" alt="" />
                </div>
              </div>
            </div>
            <!-- 24 小時熱榜 + 專題推薦 -->
            <div class="goods-aside">
              <DetailHot :hot-type="1" />
              <!-- 週熱榜 + 專題推薦 -->
              <DetailHot :hot-type="2"  />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.xtx-goods-page {
  .goods-info {
    min-height: 600px;
    background: #fff;
    display: flex;

    .media {
      width: 580px;
      height: 600px;
      padding: 30px 50px;
    }

    .spec {
      flex: 1;
      padding: 30px 30px 30px 0;
    }
  }

  .goods-footer {
    display: flex;
    margin-top: 20px;

    .goods-article {
      width: 940px;
      margin-right: 20px;
    }

    .goods-aside {
      width: 280px;
      min-height: 1000px;
    }
  }

  .goods-tabs {
    min-height: 600px;
    background: #fff;
  }

  .goods-warn {
    min-height: 600px;
    background: #fff;
    margin-top: 20px;
  }

  .number-box {
    display: flex;
    align-items: center;

    .label {
      width: 60px;
      color: #999;
      padding-left: 10px;
    }
  }

  .g-name {
    font-size: 22px;
  }

  .g-desc {
    color: #999;
    margin-top: 10px;
  }

  .g-price {
    margin-top: 10px;

    span {
      &::before {
        content: "NT$";
        font-size: 14px;
      }

      &:first-child {
        color: $priceColor;
        margin-right: 10px;
        font-size: 22px;
      }

      &:last-child {
        color: #999;
        text-decoration: line-through;
        font-size: 16px;
      }
    }
  }

  .g-service {
    background: #f5f5f5;
    width: 500px;
    padding: 20px 10px 0 10px;
    margin-top: 10px;

    dl {
      padding-bottom: 20px;
      display: flex;
      align-items: center;

      dt {
        width: 50px;
        color: #999;
      }

      dd {
        color: #666;

        &:last-child {
          span {
            margin-right: 10px;

            &::before {
              content: "•";
              color: $xtxColor;
              margin-right: 2px;
            }
          }

          a {
            color: $xtxColor;
          }
        }
      }
    }
  }

  .goods-sales {
    display: flex;
    width: 400px;
    align-items: center;
    text-align: center;
    height: 140px;

    li {
      flex: 1;
      position: relative;

      ~ li::after {
        position: absolute;
        top: 10px;
        left: 0;
        height: 60px;
        border-left: 1px solid #e4e4e4;
        content: "";
      }

      p {
        &:first-child {
          color: #999;
        }

        &:nth-child(2) {
          color: $priceColor;
          margin-top: 10px;
        }

        &:last-child {
          color: #666;
          margin-top: 10px;

          i {
            color: $xtxColor;
            font-size: 14px;
            margin-right: 2px;
          }

          &:hover {
            color: $xtxColor;
            cursor: pointer;
          }
        }
      }
    }
  }
}

.goods-tabs {
  min-height: 600px;
  background: #fff;

  nav {
    height: 70px;
    line-height: 70px;
    display: flex;
    border-bottom: 1px solid #f5f5f5;

    a {
      padding: 0 40px;
      font-size: 18px;
      position: relative;

      > span {
        color: $priceColor;
        font-size: 16px;
        margin-left: 10px;
      }
    }
  }
}

.goods-detail {
  padding: 40px;

  .attrs {
    display: flex;
    flex-wrap: wrap;
    margin-bottom: 30px;

    li {
      display: flex;
      margin-bottom: 10px;
      width: 50%;

      .dt {
        width: 100px;
        color: #999;
      }

      .dd {
        flex: 1;
        color: #666;
      }
    }
  }

  > img {
    width: 100%;
  }
}

.btn {
  margin-top: 20px;
}

.bread-container {
  padding: 25px 0;
}
</style>
