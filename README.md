# 小兔鮮 Vue 3 電商網站

跟著黑馬程式員 Vue 3 課程做的「小兔鮮」電商案例：商品瀏覽、購物車、結帳、付款到會員中心，整套購物流程都做完了。這是我的學習作品，畫面文字改成繁體中文，價格和付款方式也改成台灣常見的。

**線上網址：https://wesley11688.github.io/vue3-rabbit-shop/**
（測試帳號 `xiaotuxian001`／`123456`；後台是課程的共用測試伺服器，第一次載入可能要等幾秒；版面是電腦版，建議用電腦開）

![首頁](docs/screenshots/home.jpg)

## 功能

- **首頁**：分類選單、輪播圖、新鮮好物、人氣推薦、商品分區，圖片捲到畫面裡才載入（自訂指令 `v-img-lazy`）；往下捲會出現吸頂導覽列
- **分類頁**：一級分類頁（輪播圖、全部分類、分類商品）；二級分類頁的商品列表可以切換排序，捲到底自動載入下一頁
- **商品詳情**：放大鏡看圖、SKU 規格選擇（選不了的規格會停用）、選數量、加入購物車、24 小時熱榜
- **購物車**：沒登入時存在本機，登入後跟後台同步；可以全選、單選、改數量、刪除，頭部有購物車小視窗
- **登入**：表單驗證，登入後保留登入狀態（Pinia 持久化），token 過期（401）會導回登入頁
- **結帳與付款**：結帳頁選收貨地址、送出訂單，付款頁有倒數計時，付款結果頁
- **會員中心**：個人中心（使用者資料、猜你喜歡）、我的訂單（依狀態切換、分頁）
- **其他**：404 頁、切換頁面自動回到頂端

| 分類頁 | 商品詳情 | 我的訂單 |
|---|---|---|
| ![分類頁](docs/screenshots/category.jpg) | ![商品詳情](docs/screenshots/detail.jpg) | ![我的訂單](docs/screenshots/order.jpg) |

## 使用的技術

- **Vue 3**（`<script setup>`、Composition API）
- **Vue Router 5**：巢狀路由、動態路由參數、切換頁面回到頂端
- **Pinia**＋`pinia-plugin-persistedstate`：使用者資料、購物車、分類資料
- **Element Plus**：自動按需匯入（`unplugin-auto-import`、`unplugin-vue-components`），用 Sass 改主題色
- **axios**：請求與回應攔截器（自動帶 token、統一錯誤提示）
- **VueUse**：`useIntersectionObserver`（圖片延遲載入）、`useScroll`（吸頂導覽列）、`useMouseInElement`（放大鏡）
- **dayjs**：付款倒數計時（自己寫的 composable `useCountDown`）
- **Vite 8**、**Sass**、**ESLint＋oxlint**、**pnpm**

## 啟動方式

需要 Node.js 22.18 以上（或 24.12 以上）和 pnpm。

```bash
pnpm install
pnpm dev
```

打開 http://localhost:5173 。

其他指令：

```bash
pnpm build   # 打包到 dist
pnpm lint    # 檢查程式（會自動修正）
```

## 測試帳號

資料來自黑馬程式員提供給學員的**公開測試後台**，所有學員共用同一組帳號：

- 帳號：`xiaotuxian001`
- 密碼：`123456`

因為是大家共用的，購物車、收貨地址、訂單都可能出現別人留下的資料；後台有時回應比較慢（訂單列表大約要 6 秒）。

## 跟課程不一樣的地方

- **付款是模擬的**：課程用支付寶沙箱，但共用的沙箱帳號沒有餘額。我改成自己做的模擬付款頁 `/mockpay/:platform`，畫面上是 LINE Pay、綠界、街口、VISA，按下確認付款後呼叫後台的模擬付款介面，不會真的扣款
- **金額顯示 NT$**：只換符號，數字沒有換算匯率
- **畫面文字用繁體中文**：後台回傳的商品資料還是簡體
- **圖片素材**：沒有課程原本的圖片，logo、頁尾「APP 下載」圖示、登入頁背景都是自己做的示意圖（`src/assets/images`）；頁尾的圖示不是可以掃的 QR Code
- **自動部署**：用 GitHub Actions 在 push main 時自動打包、部署到 GitHub Pages；複製一份 `404.html`，history 模式的子頁面重新整理才不會 404
- **新版套件**：課程影片的版本比較舊，這裡用的是 Vue Router 5、Pinia 4、Vite 8、ESLint 10 的寫法

## 資料夾結構

```
src/
├── apis/          # 各頁面的後台介面
├── components/    # 共用元件（放大鏡 ImageView、規格選擇 XtxSku）
├── composables/   # useCountDown 倒數計時
├── directives/    # v-img-lazy 圖片延遲載入
├── router/        # 路由設定
├── stores/        # Pinia：使用者、購物車、分類
├── styles/        # 全域樣式、Element Plus 主題色
├── utils/         # axios 實例與攔截器
└── views/         # 各頁面
```

## 說明

這個專案只用來學習和當作品集，商品圖片和資料的版權屬於原作者。
