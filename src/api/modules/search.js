import { SearchApi } from "@/api/index";

const state = {
    searchlist: [],
};//数据仓库
const mutations = {
    SearchList(state, searchlist) {
        state.searchlist = searchlist;
    }
};//修改state唯一手段
const actions = {
    async getSearchList({ commit }, parmas = {}) {
        let res = await SearchApi.ReqSearchList(parmas);
        if (res.code === 200) {
            commit("SearchList", res.data)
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