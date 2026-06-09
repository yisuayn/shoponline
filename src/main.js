import Vue from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";

// 引入全局 UI 配置
import '@/plugins/ui'

// 引入全局样式（如果需要）
import 'element-ui/lib/theme-chalk/index.css'
// Ant Design Vue 样式会通过 babel-plugin-import 自动按需引入

Vue.config.productionTip = false;

new Vue({
  router,
  store,
  render: (h) => h(App),
}).$mount("#app");
