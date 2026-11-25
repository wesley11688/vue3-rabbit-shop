<!-- 產品列表：依課程模板憑記憶整理，拿到老師原檔後以原檔為準 -->
<script setup>
import { ref, onMounted } from 'vue'
import HomePanel from './HomePanel.vue'
import { getGoodsAPI } from '@/apis/Home'
import GoodsItem from './GoodsItem.vue'
// 產品列表：每一項是一個分類（居家、美食…），裡面的 goods 是該分類的商品
const goodsProduct = ref([])

const getGoods = async () => {
  const res = await getGoodsAPI()
  goodsProduct.value = res.result
}

onMounted(() => getGoods())
</script>

<template>
  <div class="home-product">
    <HomePanel :title="cate.name" v-for="cate in goodsProduct" :key="cate.id">
      <div class="box">
        <RouterLink class="cover" to="/">
          <img v-img-lazy="cate.picture" />
          <strong class="label">
            <span>{{ cate.name }}館</span>
            <span>{{ cate.saleInfo }}</span>
          </strong>
        </RouterLink>
        <ul class="goods-list">
          <li v-for="good in cate.goods" :key="good.id">
           <goods-item :good="good"></goods-item>
          </li>
        </ul>
      </div>
    </HomePanel>
  </div>
</template>

<style scoped lang="scss">
.home-product {
  background: #fff;
  margin-top: 20px;

  .sub {
    margin-bottom: 2px;

    a {
      padding: 2px 12px;
      font-size: 16px;
      border-radius: 4px;

      &:hover {
        background: $xtxColor;
        color: #fff;
      }

      &:last-child {
        margin-right: 80px;
      }
    }
  }

  .box {
    display: flex;

    // 左邊大圖
    .cover {
      width: 240px;
      height: 610px;
      margin-right: 10px;
      position: relative;

      img {
        width: 100%;
        height: 100%;
      }

      .label {
        width: 188px;
        height: 66px;
        display: flex;
        font-size: 18px;
        color: #fff;
        line-height: 66px;
        font-weight: normal;
        position: absolute;
        left: 0;
        top: 50%;
        transform: translate3d(0, -50%, 0);

        span {
          text-align: center;

          &:first-child {
            width: 76px;
            background: rgb(0 0 0 / 90%);
          }

          &:last-child {
            flex: 1;
            background: rgb(0 0 0 / 70%);
          }
        }
      }
    }

    // 右邊商品，一列 4 個
    .goods-list {
      width: 990px;
      display: flex;
      flex-wrap: wrap;

      li {
        width: 240px;
        height: 300px;
        margin-right: 10px;
        margin-bottom: 10px;

        // 最後一列不要下邊距
        &:nth-last-child(-n + 4) {
          margin-bottom: 0;
        }

        // 每列第 4 個不要右邊距
        &:nth-child(4n) {
          margin-right: 0;
        }
      }
    }

  }
}
</style>
