import { ref, computed, onUnmounted } from 'vue'
import dayjs from 'dayjs'

export const useCountDown = () => {
  let timer = null
  const time = ref(0)
  // 秒數格式化成「mm分ss秒」
  const formatTime = computed(() => dayjs.unix(time.value).format('mm分ss秒'))
  // 拿到剩餘秒數後才開始倒數
  const start = (currentTime) => {
    time.value = currentTime
    timer = setInterval(() => {
      time.value--
    }, 1000)
  }
  // 元件銷毀時清掉計時器
  onUnmounted(() => {
    // 影片寫 timer && clearInterval(timer)，lint 不接受只為副作用的 &&，改用 if
    if (timer) clearInterval(timer)
  })
  return { formatTime, start }
}