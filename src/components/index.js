// 將 components 裡面的元件寫成插件，在 main.js 用 app.use 做『全局註冊』
// 這個檔案就在 src/components 裡，路徑從 ./ 開始，不用再寫 components
import ImageView from './ImageView/index.vue'
import XtxSku from './XtxSku/index.vue'

export const componentPlugin = {
  install(app) {
    // app.component('元件名稱', 元件)：名稱用大寫開頭，模板寫 <XtxImageView /> 才找得到
    app.component('XtxImageView', ImageView)
    app.component('XtxSku', XtxSku)
  }
}
