<!-- 詳情頁熱榜元件：模板照課程，樣式後半段影片沒拍到，憑記憶寫，拿到老師原檔後以原檔為準 -->
<script setup>
import { fetchHotGoodsAPI } from '@/apis/detail'
import { ref , onMounted  } from 'vue'
import { useRoute } from 'vue-router'

// hotType：1 是 24 小時熱榜，2 是週熱榜（父元件寫 :hot-type="1"，會自動對應到 hotType）
const props = defineProps({
  hotType: {
    type: Number,
  }
})

const route = useRoute()

// 依 id 取得熱榜商品
const hotList = ref([])

const getHotList = async () =>{
  const res = await fetchHotGoodsAPI({
    id: route.params.id,
    type: props.hotType,
  })
  hotList.value = res.result
}

onMounted(() => {
  getHotList()
})
</script>

<template>
  <div class="goods-hot">
    <!-- 依 hotType 顯示不同標題，v-if 和 v-else 要相鄰 -->
    <h3 v-if="hotType === 1">24 小時熱榜</h3>
    <h3 v-else>週熱榜</h3>
    <!-- 商品區塊 -->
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
