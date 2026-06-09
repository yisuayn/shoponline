<template>
  <footer class="sy-footer">
    <div class="footer-container">
      <!-- 顶部：品牌介绍 + 联系方式 -->
      <div class="footer-top">
        <div class="footer-brand">
          <div class="brand-logo">
            <span class="logo-icon">晟</span>
            <span class="logo-text">晟玥</span>
          </div>
          <p class="brand-desc">
            品质生活，从晟玥开始<br>
            为您甄选全球好物，打造精致生活体验
          </p>
          <div class="contact-info">
            <div class="contact-item">
              <i class="el-icon-phone-outline"></i>
              <span>400-888-6666</span>
            </div>
            <div class="contact-item">
              <i class="el-icon-message"></i>
              <span>service@shengyue.com</span>
            </div>
            <div class="contact-item">
              <i class="el-icon-location-outline"></i>
              <span>上海市浦东新区晟玥大厦</span>
            </div>
          </div>
        </div>

        <div class="footer-links">
          <div class="link-group">
            <h4>购物指南</h4>
            <ul>
              <li><a href="#">购物流程</a></li>
              <li><a href="#">会员权益</a></li>
              <li><a href="#">优惠券使用</a></li>
              <li><a href="#">积分商城</a></li>
            </ul>
          </div>
          <div class="link-group">
            <h4>配送方式</h4>
            <ul>
              <li><a href="#">配送范围</a></li>
              <li><a href="#">配送时效</a></li>
              <li><a href="#">运费说明</a></li>
              <li><a href="#">国际物流</a></li>
            </ul>
          </div>
          <div class="link-group">
            <h4>售后服务</h4>
            <ul>
              <li><a href="#">退换货政策</a></li>
              <li><a href="#">质量保证</a></li>
              <li><a href="#">维修服务</a></li>
              <li><a href="#">投诉建议</a></li>
            </ul>
          </div>
          <div class="link-group">
            <h4>关于我们</h4>
            <ul>
              <li><a href="#">品牌故事</a></li>
              <li><a href="#">加入我们</a></li>
              <li><a href="#">合作招商</a></li>
              <li><a href="#">联系我们</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-subscribe">
          <h4>关注我们</h4>
          <div class="qrcode">
            <div class="qrcode-item">
              <div class="qrcode-img wechat"></div>
              <p>官方微信</p>
            </div>
            <div class="qrcode-item">
              <div class="qrcode-img weibo"></div>
              <p>官方微博</p>
            </div>
          </div>
          <div class="subscribe-form">
            <p>订阅最新优惠资讯</p>
            <div class="input-group">
              <input 
                type="email" 
                v-model="email" 
                placeholder="请输入您的邮箱"
                @keyup.enter="handleSubscribe"
              >
              <button @click="handleSubscribe">订阅</button>
            </div>
          </div>
        </div>
      </div>

      <!-- 中间：友情链接 + 合作伙伴 -->
      <div class="footer-middle">
        <div class="partners">
          <span>合作伙伴：</span>
          <a href="#">支付宝</a>
          <a href="#">微信支付</a>
          <a href="#">银联</a>
          <a href="#">顺丰速运</a>
          <a href="#">京东物流</a>
        </div>
      </div>

      <!-- 底部：版权信息 -->
      <div class="footer-bottom">
        <div class="copyright">
          <p>© 2024 晟玥电商平台 版权所有</p>
          <p>
            <a href="#">ICP证：沪ICP备12345678号</a>
            <a href="#">公安备案：31011512345678</a>
            <a href="#">营业执照</a>
          </p>
        </div>
        <div class="payment-icons">
          <i class="payment-icon visa"></i>
          <i class="payment-icon mastercard"></i>
          <i class="payment-icon alipay"></i>
          <i class="payment-icon wechatpay"></i>
          <i class="payment-icon unionpay"></i>
        </div>
      </div>
    </div>

    <!-- 回到顶部按钮 -->
    <transition name="fade">
      <div 
        v-show="showBackTop" 
        class="back-to-top"
        @click="scrollToTop"
      >
        <i class="el-icon-caret-top"></i>
        <span>顶部</span>
      </div>
    </transition>
  </footer>
</template>

<script>
import "./index.scss"
export default {
  name: 'SyFooter',
  data() {
    return {
      email: '',
      showBackTop: false
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll)
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.handleScroll)
  },
  methods: {
    handleSubscribe() {
      if (!this.email) {
        this.$message?.warning('请输入邮箱地址')
        return
      }
      const emailRegex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/
      if (!emailRegex.test(this.email)) {
        this.$message?.warning('请输入正确的邮箱格式')
        return
      }
      // 调用订阅接口
      console.log('订阅邮箱：', this.email)
      this.$message?.success('订阅成功！')
      this.email = ''
    },
    handleScroll() {
      this.showBackTop = window.pageYOffset > 500
    },
    scrollToTop() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    }
  }
}
</script>