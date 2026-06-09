// api/modules/home.js
import { HomeApi } from '@/api/index';

const state = {
  //根据接口返回数据类型进行初始化
  categorylist: [],
  NewsInfo: [],
};
const mutations = {
  getlist(state, categorylist) {
    state.categorylist = categorylist;
  },
  getNews(state, NewsInfo) {
    state.NewsInfo = NewsInfo;
  }
};
const actions = {
  async getCategoryList({ commit }) {//获取首页菜单数据
    let res = await HomeApi.reqcategorylist();
    if (res.code === 200) {
      commit("getlist", res.data)
    }
  },
  async getNewsInfo({ commit }) {//获取首页咨询信息
    let res = await HomeApi.reqgetNewsInfo();
    if (res.code === 200) {
      const NewsData = [...res.data.hot,...res.data.notice,...res.data.promotion];
      commit("getNews", NewsData)
    }
  }
};
const getters = {};

export default {
  state,
  mutations,
  actions,
  getters
}