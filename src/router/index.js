import { name } from "dayjs/locale/zh-cn";
import Vue from "vue";
import VueRouter from "vue-router";
import { verifyToken } from '@/utils/crypto';

Vue.use(VueRouter);

// 重写push|repalce
// 先保存一份vuerouter原型对象的push
let originPush = VueRouter.prototype.push;
VueRouter.prototype.push = function (location, resolve, reject) {
  if (reject && resolve) {
    originPush.call(this, location, resolve, reject)
  } else {
    originPush.call(this, location, () => { }, () => { })
  }
}

// 路由配置
const routes = [
  {
    path: "/",
    component: () => import("@/components/layout"),
    children: [
      {
        path: "/",
        name: 'Home',
        component: () => import('@/views/home'),
      },
      {
        path: "/search/:k?",
        name: 'Search',
        component: () => import('@/views/search'),
      },
      {
        path:"/productdetail/:id?",
        name:'ProductDetail',
        component:()=>import('@/views/product')
      }
    ]
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login.vue'),
    meta: { title: '登录', guest: true }
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/regesiter.vue'),
    meta: { title: '注册', guest: true }
  },
  {
    path: '*',
    name: 'NotFound',
    component: () => import('@/views/404.vue'),
    meta: { title: '404' }
  }
];

const router = new VueRouter({
  mode: "history",
  base: process.env.BASE_URL,
  routes,
});


export default router;
