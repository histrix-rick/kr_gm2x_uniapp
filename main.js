import App from './App'
import messages from './locale/index'
import uView from '@/uni_modules/uview-ui'
// #ifdef WEB
import uWeb from "@/common/uni.webview.1.5.4.js";
// #endif
Vue.use(uView)

let i18nConfig = {
  locale: uni.getLocale(),
  messages
}

// #ifdef WEB
Vue.prototype.$uWeb = uWeb;
// #endif


// #ifndef VUE3
import Vue from 'vue'
import './uni.promisify.adaptor'
import VueI18n from 'vue-i18n'

Vue.use(VueI18n)
const i18n = new VueI18n(i18nConfig)

Vue.config.productionTip = false
App.mpType = 'app'
const app = new Vue({
	i18n,
  ...App
})
app.$mount()
// #endif

// #ifdef VUE3
import { createSSRApp } from 'vue'
import { createI18n } from 'vue-i18n'
const i18n = createI18n(i18nConfig)
export function createApp() {
  const app = createSSRApp(App)
    app.use(i18n)
  return {
    app
  }
}
// #endif