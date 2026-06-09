<!-- components/common/Header/index.vue -->
<template>
  <div class="header">
    <div class="top-bar">
      <div class="container">
        <div class="left">
          <span>晟玥欢迎您！</span>
          <router-link to="/login" v-if="!userInfo.username">请登录</router-link>|
          <router-link to="/register" v-if="!userInfo.username">免费注册</router-link>
          <span>欢迎回来，{{ userInfo.username}}</span>
        </div>
        <div class="right">
          <a href="/order">我的订单</a>
          <a href="/cart">我的购物车</a>
          <a href="/profile">我的晟玥</a>
          <a href="/member">晟玥会员</a>
          <a href="/enterprise">企业采购</a>
          <a href="/follow">关注晟玥</a>
          <a href="/cooperation">合作招商</a>
          <a href="/merchant">商家后台</a>
        </div>
      </div>
    </div>
    <div class="main-header">
      <div class="container">
        <div class="logo">
          <h1><router-link to="/">晟玥</router-link></h1>
        </div>
        
        <SearchBar />
        
        <div class="actions">
          <a href="/cart" class="cart">
            <i class="el-icon-shopping-cart-2"></i>
            我的购物车
            <!-- <span class="badge" v-if="cartCount">{{ cartCount }}</span> -->
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import SearchBar from '@/components/common/searchbar/index.vue';
import { mapState, mapGetters } from 'vuex';
import "./index.scss"
import { RouterLink } from 'vue-router';

export default {
  name: 'AppHeader',
  components: {
    SearchBar,
  },
  data() {
        return {
            userInfo: null
        }
    },
  // computed: {
  //   ...mapState('user', ['userInfo']),
  //   ...mapGetters('cart', ['cartCount']),
  //   isLogin() {
  //     return !!this.userInfo.token
  //   }
  // }
  created() {
        // 从 localStorage 获取用户信息
        const userInfoStr = localStorage.getItem('userInfo');
        if (userInfoStr) {
            this.userInfo = JSON.parse(userInfoStr);
        }
    }
}
</script>