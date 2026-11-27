<!-- SKU 規格選擇元件：課程提供的現成元件，模板照課程截圖，script 和樣式憑記憶寫，拿到老師原檔後以原檔為準 -->
<template>
  <div class="goods-sku">
    <dl v-for="item in goods.specs" :key="item.id">
      <dt>{{ item.name }}</dt>
      <dd>
        <template v-for="val in item.values" :key="val.name">
          <!-- 有圖片的規格顯示圖片，沒有的顯示文字 -->
          <img :class="{ selected: val.selected, disabled: val.disabled }" @click="clickSpecs(item, val)"
            v-if="val.picture" :src="val.picture" />
          <span :class="{ selected: val.selected, disabled: val.disabled }" @click="clickSpecs(item, val)" v-else>{{
            val.name
          }}</span>
        </template>
      </dd>
    </dl>
  </div>
</template>

<script>
import { watchEffect } from 'vue'
import getPowerSet from './power-set'
const spliter = '★'

// 依 skus 資料產生路徑字典物件
const getPathMap = (skus) => {
  const pathMap = {}
  if (skus && skus.length > 0) {
    skus.forEach(sku => {
      // 1. 篩選出有庫存的 sku
      if (sku.inventory) {
        // 2. 取得 sku 的屬性值陣列
        const specs = sku.specs.map(spec => spec.valueName)
        // 3. 取得屬性值陣列的所有子集
        const powerSet = getPowerSet(specs)
        // 4. 放進路徑字典
        powerSet.forEach(set => {
          const key = set.join(spliter)
          // 還沒有這個 key 就先建一個空陣列
          if (!pathMap[key]) {
            pathMap[key] = []
          }
          pathMap[key].push(sku.id)
        })
      }
    })
  }
  return pathMap
}

// 初始化禁用狀態
function initDisabledStatus(specs, pathMap) {
  if (specs && specs.length > 0) {
    specs.forEach(spec => {
      spec.values.forEach(val => {
        // 路徑字典裡沒有這個值，代表沒庫存，設成禁用
        val.disabled = !pathMap[val.name]
      })
    })
  }
}

// 取得目前選中的規格陣列（沒選的位置是 undefined）
const getSelectedArr = (specs) => {
  const selectedArr = []
  specs.forEach((spec, index) => {
    const selectedVal = spec.values.find(val => val.selected)
    if (selectedVal) {
      selectedArr[index] = selectedVal.name
    } else {
      selectedArr[index] = undefined
    }
  })
  return selectedArr
}

// 更新按鈕的禁用狀態
const updateDisabledStatus = (specs, pathMap) => {
  // 逐一處理每一種規格
  specs.forEach((item, i) => {
    const selectedArr = getSelectedArr(specs)
    // 逐一處理每個按鈕
    item.values.forEach(val => {
      if (!val.selected) {
        selectedArr[i] = val.name
        // 去掉 undefined 後組成 key
        const key = selectedArr.filter(value => value).join(spliter)
        val.disabled = !pathMap[key]
      }
    })
  })
}

export default {
  name: 'XtxGoodSku',
  props: {
    // specs：所有的規格資訊；skus：所有的 sku 組合
    goods: {
      type: Object,
      default: () => ({ specs: [], skus: [] })
    }
  },
  emits: ['change'],
  setup(props, { emit }) {
    let pathMap = {}
    watchEffect(() => {
      // 取得路徑字典
      pathMap = getPathMap(props.goods.skus)
      // 元件初始化時更新禁用狀態
      initDisabledStatus(props.goods.specs, pathMap)
    })

    const clickSpecs = (item, val) => {
      if (val.disabled) return false
      // 選中和取消選中
      if (val.selected) {
        val.selected = false
      } else {
        item.values.forEach(bv => { bv.selected = false })
        val.selected = true
      }
      // 點擊後重新更新禁用狀態
      updateDisabledStatus(props.goods.specs, pathMap)
      // 觸發 change 事件，把選好的 sku 資訊傳給父元件
      const selectedArr = getSelectedArr(props.goods.specs).filter(value => value)
      // 每種規格都選了才傳完整資訊，否則傳空物件
      if (selectedArr.length === props.goods.specs.length) {
        // 從路徑字典取得 skuId
        const skuId = pathMap[selectedArr.join(spliter)][0]
        const sku = props.goods.skus.find(sku => sku.id === skuId)
        emit('change', {
          skuId: sku.id,
          price: sku.price,
          oldPrice: sku.oldPrice,
          inventory: sku.inventory,
          specsText: sku.specs.reduce((p, n) => `${p} ${n.name}：${n.valueName}`, '').trim()
        })
      } else {
        emit('change', {})
      }
    }
    return { clickSpecs }
  }
}
</script>

<style scoped lang="scss">
@mixin sku-state-mixin {
  border: 1px solid #e4e4e4;
  margin-right: 10px;
  cursor: pointer;

  &.selected {
    border-color: $xtxColor;
  }

  &.disabled {
    opacity: 0.6;
    border-style: dashed;
    cursor: not-allowed;
  }
}

.goods-sku {
  padding-left: 10px;
  padding-top: 20px;

  dl {
    display: flex;
    padding-bottom: 20px;
    align-items: center;

    dt {
      width: 50px;
      color: #999;
    }

    dd {
      flex: 1;
      color: #666;

      > img {
        width: 50px;
        height: 50px;
        margin-bottom: 4px;
        @include sku-state-mixin;
      }

      > span {
        display: inline-block;
        height: 30px;
        line-height: 28px;
        padding: 0 20px;
        margin-bottom: 4px;
        @include sku-state-mixin;
      }
    }
  }
}
</style>
