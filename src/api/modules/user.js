// store/modules/user.js
import { login, getUserInfo } from '@/api/modules/user'
import { setToken, removeToken } from '@/utils/storage'

const state = {
  token: '',
  userInfo: {}
}

const mutations = {
  SET_TOKEN: (state, token) => {
    state.token = token
    setToken(token)
  },
  SET_USER_INFO: (state, info) => {
    state.userInfo = info
  },
  LOGOUT: (state) => {
    state.token = ''
    state.userInfo = {}
    removeToken()
  }
}

const actions = {
  // 登录
  async login({ commit }, userInfo) {
    const { data } = await login(userInfo)
    commit('SET_TOKEN', data.token)
    return data
  },
  
  // 获取用户信息
  async getUserInfo({ commit, state }) {
    if (!state.token) return
    const { data } = await getUserInfo()
    commit('SET_USER_INFO', data)
  },
  
  // 退出登录
  logout({ commit }) {
    commit('LOGOUT')
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}