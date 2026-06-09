// api/request.js
import axios from 'axios';
import { Message } from 'element-ui';
import store from '@/store';
import router from '@/router';
import nprogress from 'nprogress';
import "nprogress/nprogress.css";

// 创建 axios 实例
const service = axios.create({
  baseURL: "/api", // 从环境变量读取
  timeout: 15000
})

// 请求拦截器
service.interceptors.request.use(
  (config) => {
    nprogress.start();
    // 添加 token
    // const token = store.state.user.token
    // if (token) {
    //   config.headers['Authorization'] = `Bearer ${token}`
    // }
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// 响应拦截器
service.interceptors.response.use(
  (response) => {
    const res = response.data

    // 根据后端返回的 code 判断
    // if (res.code !== 200) {
    //   Message.error(res.message || '请求失败')

    //   // token 过期
    //   if (res.code === 401) {
    //     store.dispatch('user/logout')
    //     router.push('/login')
    //   }
    //   return Promise.reject(new Error(res.message || 'Error'))
    // }
    nprogress.done();
    return res;
  },
  error => {
    Message.error(error.message || '网络错误')
    return Promise.reject(error)
  }
)

export default service;