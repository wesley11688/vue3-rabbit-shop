<!-- 新鮮好物：依課程模板憑記憶整理，拿到老師原檔後以原檔為準 -->
<script setup>
import { ref, onMounted } from 'vue'
import HomePanel from './HomePanel.vue'
import { findNewAPI } from '@/apis/Home'

// 新鮮好物列表
const newList = ref([])

onMounted(() => {
  findNewAPI().then((res) => {
    newList.value = res.result
  })
})
</script>

<template>
  <HomePanel title="新鮮好物" sub-title="新鮮出爐 品質靠譜">
    <!-- 插槽主體內容 -->
    <ul class="goods-list">
      <li v-for="item in newList" :key="item.id">
        <RouterLink :to="`/detail/${item.id}`">
          <img :src="item.picture" alt="" />
          <p class="name">{{ item.name }}</p>
          <p class="price">&yen;{{ item.price }}</p>
        </RouterLink>
      </li>
    </ul>
  </HomePanel>
</template>

<style scoped lang="scss">
.goods-list {
  display: flex;
  justify-content: space-between;
  height: 406px;

  li {
    width: 306px;
    height: 406px;
    background: #f0f9f4;
    transition: all 0.5s;

    &:hover {
      transform: translate3d(0, -3px, 0);
      box-shadow: 0 3px 8px rgb(0 0 0 / 20%);
    }

    img {
      width: 306px;
      height: 306px;
    }

    p {
      font-size: 22px;
      padding-top: 12px;
      text-align: center;
      text-overflow: ellipsis;
      overflow: hidden;
      white-space: nowrap;
    }

    .price {
      color: $priceColor;
    }
  }
}
</style>
