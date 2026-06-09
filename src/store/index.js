import Vue from "vue";
import Vuex from "vuex";

Vue.use(Vuex);
import home from "@/api/modules/home";
import order from "@/api/modules/order";;
import carousel from "@/api/modules/carousel";
import search from "@/api/modules/search";
import product from "@/api/modules/product";

export default new Vuex.Store({
  // state: {},//仓库数据存储
  // getters: {},//理解为计算属性，用于简化仓库数据，让组件获取仓库数据更方便
  // mutations: {},//修改state数据唯一手段
  // actions: {},//处理action，书写自己的业务逻辑，也可以处理异步
  modules: {
    home,
    order,
    carousel,
    search,
    product,
  },//实现vueX仓库模块式开发
});
