<!-- 詳情頁熱榜元件：模板照課程，樣式後半段影片沒拍到，憑記憶寫，拿到老師原檔後以原檔為準 -->
<script setup>
import { fetchHotGoodsAPI } from '@/apis/detail'
import { ref , onMounted  } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

// 依 id 取得熱榜商品
const hotList = ref([])

const getHotList = async () =>{
  const res = await fetchHotGoodsAPI({
    id: route.params.id,
    type: 1,
  })
  hotList.value = res.result
}

onMounted(() => {
  getHotList()
})
</script>

<template>
  <div class="goods-hot">
    <h3>週日榜單</h3>
    <!-- 商品區塊：先用 3 筆假資料，下一步接介面 -->
    <RouterLink to="/" class="goods-item" v-for="item in hotList" :key="item.id">
      <img :src="item.picture" alt="" />
      <p class="name ellipsis">{{ item.name }}</p>
      <p class="desc ellipsis">{{ item.desc }}</p>
      <p class="price">&yen;{{ item.price  }}</p>
    </RouterLink>
  </div>
</template>

<style scoped lang="scss">
.goods-hot {
  h3 {
    height: 70px;
    background: $helpColor;
    color: #fff;
    font-size: 18px;
    line-height: 70px;
    padding-left: 25px;
    margin-bottom: 10px;
    font-weight: normal;
  }

  .goods-item {
    display: block;
    padding: 20px 30px;
    text-align: center;
    background: #fff;

    img {
      width: 160px;
      height: 160px;
    }

    p {
      padding-top: 10px;
    }

    .name {
      font-size: 16px;
    }

    .desc {
      color: #999;
      height: 29px;
    }

    .price {
      color: $priceColor;
      font-size: 20px;
    }
  }
}
</style>
