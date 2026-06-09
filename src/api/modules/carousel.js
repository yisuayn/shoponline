import { CarouselApi } from "@/api/index";
const state = { carousellist: [], };//数据仓库
const mutations = {
    CarouselList(state, carousellist) {
        state.carousellist = carousellist;
    },
};//修改state唯一手段
const actions = {
    async getCarouselLsit({ commit }) {
        let res = await CarouselApi.ReqCarousel();
        if (res.code === 200) {
            commit("CarouselList", res.data)
        }
    }
};//书写数据逻辑
const getters  = {};//属性计算
export default {
    state,
    actions,
    getters,
    mutations
}