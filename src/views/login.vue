<template>
    <div class="login-container">
        <div class="login-card">
            <!-- 左侧装饰区域 -->
            <div class="login-left">
                <div class="brand-info">
                    <div class="logo">
                        <svg class="logo-icon" viewBox="0 0 24 24" fill="none">
                            <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" stroke-width="1.5"
                                stroke-linecap="round" stroke-linejoin="round" />
                            <path d="M2 17L12 22L22 17" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"
                                stroke-linejoin="round" />
                            <path d="M2 12L12 17L22 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"
                                stroke-linejoin="round" />
                        </svg>
                        <span>StyleHub</span>
                    </div>
                    <h2>欢迎回来</h2>
                    <p>登录您的账户，发现更多精彩商品</p>
                    <div class="features">
                        <div class="feature-item">
                            <svg viewBox="0 0 24 24" fill="none">
                                <path d="M20 12V8H4V12M20 12L12 16L4 12M20 12L20 18M4 12L4 18" stroke="currentColor"
                                    stroke-width="1.5" />
                                <path d="M12 4V8M12 8L8 6M12 8L16 6" stroke="currentColor" stroke-width="1.5" />
                            </svg>
                            <span>免费配送</span>
                        </div>
                        <div class="feature-item">
                            <svg viewBox="0 0 24 24" fill="none">
                                <path d="M12 6V12L15 15" stroke="currentColor" stroke-width="1.5" />
                                <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.5" />
                            </svg>
                            <span>24/7 客服</span>
                        </div>
                        <div class="feature-item">
                            <svg viewBox="0 0 24 24" fill="none">
                                <path
                                    d="M20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12C4 7.58172 7.58172 4 12 4"
                                    stroke="currentColor" stroke-width="1.5" />
                                <path d="M12 8V12L15 15" stroke="currentColor" stroke-width="1.5" />
                                <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.5" />
                            </svg>
                            <span>正品保证</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 右侧表单区域 -->
            <div class="login-right">
                <div class="form-container">
                    <div class="form-header">
                        <h2>登录账户</h2>
                        <p class="subtitle">欢迎回来，请登录您的账户</p>
                    </div>

                    <el-form ref="loginForm" :model="loginForm" :rules="loginRules" label-position="left"
                        :label-width="labelWidth" class="login-form">
                        <el-form-item label="邮箱 / 手机号" prop="account">
                            <el-input v-model="loginForm.account" placeholder="请输入邮箱或手机号" prefix-icon="el-icon-user"
                                size="large" />
                        </el-form-item>

                        <el-form-item label="密码" prop="password">
                            <el-input v-model="loginForm.password" type="password" placeholder="请输入密码"
                                prefix-icon="el-icon-lock" size="large" show-password />
                        </el-form-item>

                        <div class="form-options">
                            <el-checkbox v-model="loginForm.remember">记住密码</el-checkbox>
                            <a href="javascript:;" class="forgot-link" @click="handleForgotPassword">忘记密码？</a>
                        </div>

                        <el-button type="primary" size="large" :loading="loginLoading" @click="handleLogin"
                            class="submit-btn">
                            登录
                        </el-button>

                        <div class="register-link">
                            还没有账户？
                            <router-link to="/register" class="link">立即注册</router-link>
                        </div>

                        <div class="social-login">
                            <div class="divider">
                                <span>或使用以下方式登录</span>
                            </div>
                            <div class="social-icons">
                                <button class="social-icon wechat" @click="socialLogin('wechat')">
                                    <svg viewBox="0 0 24 24" fill="none">
                                        <path
                                            d="M16 8C16 11.3137 13.3137 14 10 14C8.907 14 7.875 13.706 7 13.2L4 14L5.5 11.5C5.5 11.5 5 10.5 5 9.5C5 6.46243 7.46243 4 10.5 4C13.5376 4 16 6.46243 16 9.5V8Z"
                                            fill="currentColor" />
                                        <path
                                            d="M20 16C20 18.2091 18.2091 20 16 20C14.5 20 13.2 19.2 12.5 18L9 19L10.5 16.5C10.5 16.5 10 15.5 10 14.5C10 12.2909 11.7909 10.5 14 10.5C16.2091 10.5 18 12.2909 18 14.5V16H20Z"
                                            fill="currentColor" />
                                    </svg>
                                </button>
                                <button class="social-icon weibo" @click="socialLogin('weibo')">
                                    <svg viewBox="0 0 24 24" fill="none">
                                        <path
                                            d="M18 8C18 9.10457 17.1046 10 16 10C14.8954 10 14 9.10457 14 8C14 6.89543 14.8954 6 16 6C17.1046 6 18 6.89543 18 8Z"
                                            fill="currentColor" />
                                        <path
                                            d="M8 12C8 14.2091 9.79086 16 12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12Z"
                                            fill="currentColor" />
                                    </svg>
                                </button>
                                <button class="social-icon github" @click="socialLogin('github')">
                                    <svg viewBox="0 0 24 24" fill="none">
                                        <path
                                            d="M12 2C6.477 2 2 6.477 2 12C2 16.42 4.865 20.166 8.84 21.489C9.34 21.581 9.5 21.279 9.5 21.02C9.5 20.787 9.5 20.16 9.5 19.3C7.54 19.69 7.07 18.37 7.07 18.37C6.71 17.48 6.16 17.28 6.16 17.28C5.4 16.88 6.22 16.89 6.22 16.89C7.07 16.95 7.5 17.76 7.5 17.76C8.2 19.02 9.35 18.73 9.5 18.48C9.6 17.94 9.84 17.57 10.1 17.36C8.01 17.12 5.81 16.19 5.81 12.13C5.81 10.96 6.22 10 6.91 9.24C6.79 9 6.42 7.92 7 6.57C7 6.57 7.93 6.3 9.5 7.58C10.39 7.32 11.34 7.19 12.29 7.19C13.24 7.19 14.19 7.32 15.08 7.58C16.65 6.3 17.58 6.57 17.58 6.57C18.16 7.92 17.79 9 17.67 9.24C18.36 10 18.77 10.96 18.77 12.13C18.77 16.2 16.56 17.12 14.46 17.36C14.79 17.65 15.08 18.2 15.08 19.05C15.08 20.28 15.08 21.26 15.08 21.49C15.08 21.75 15.24 22.06 15.74 21.97C19.72 20.65 22.5 16.9 22.5 12C22.5 6.48 17.52 2 12 2Z"
                                            fill="currentColor" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </el-form>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { authAPI } from "@/api/auth";

export default {
    name: 'Login',
    data() {
        return {
            labelWidth: "100px",
            loginLoading: false,
            loginForm: {
                account: '',
                password: '',
                remember: false
            },
            loginRules: {
                account: [
                    { required: true, message: '请输入邮箱或手机号', trigger: 'blur' },
                    {
                        validator: (rule, value, callback) => {
                            const emailReg = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/
                            const phoneReg = /^1[3-9]\d{9}$/
                            if (emailReg.test(value) || phoneReg.test(value)) {
                                callback()
                            } else {
                                callback(new Error('请输入正确的邮箱或手机号'))
                            }
                        },
                        trigger: 'blur'
                    }
                ],
                password: [
                    { required: true, message: '请输入密码', trigger: 'blur' },
                    { min: 6, max: 20, message: '密码长度为6-20位', trigger: 'blur' }
                ]
            }
        }
    },
    mounted() {
        // 如果有保存的账号密码，自动填充
        const savedAccount = localStorage.getItem('savedAccount');
        const savedPassword = localStorage.getItem('savedPassword');
        if (savedAccount && savedPassword) {
            this.loginForm.account = savedAccount
            this.loginForm.password = savedPassword
            this.loginForm.remember = true
        }
        // 输入框自适应
        this.handleResize();
        window.addEventListener('resize', this.handleResize);
    },
    beforeDestroy() {
        window.removeEventListener('resize', this.handleResize);
    },
    methods: {
        // 输入框自适应代码
        handleResize() {
            const width = window.innerWidth
            if (width < 768) {
                this.labelWidth = '80px'   // 移动端
            } else if (width < 1200) {
                this.labelWidth = '100px'  // 平板
            } else {
                this.labelWidth = '120px'  // 桌面端
            }
        },
        async handleLogin() {
            try {
                await this.$refs.loginForm.validate()
                this.loginLoading = true

                // 模拟API请求
                const response = await authAPI.login({
                    account: this.loginForm.account,
                    password: this.loginForm.password
                })

                if (response.success) {
                    // 保存登录状态
                    if (this.loginForm.remember) {
                        localStorage.setItem('savedAccount', this.loginForm.account)
                        localStorage.setItem('savedPassword', this.loginForm.password)
                    } else {
                        localStorage.removeItem('savedAccount')
                        localStorage.removeItem('savedPassword')
                    }

                    // 存储token
                    localStorage.setItem('token', response.data.token)
                    localStorage.setItem('userInfo', JSON.stringify(response.data.userInfo))

                    this.$elementMessage.success('登录成功！欢迎回来')

                    // 跳转到首页或之前的页面
                    const redirect = this.$route.query.redirect || '/'
                    this.$router.push(redirect)
                } else {
                    this.$elementMessage.error(response.message || '登录失败，请检查账号密码')
                }
                this.loginLoading = false
            } catch (error) {
                console.log('登录表单验证失败', error)
                this.loginLoading = false
            }
        },

        handleForgotPassword() {
            this.$elementMessage.info('请联系客服重置密码')
            // 或者跳转到忘记密码页面
            // this.$router.push('/forgot-password')
        },

        socialLogin(platform) {
            this.$elementMessage(`使用${platform}登录功能开发中...`)
            // 实际项目中调用第三方登录API
        }
    }
}
</script>

<style scoped>
.login-container {
    min-height: 100vh;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
}

.login-card {
    width: 1000px;
    max-width: 100%;
    background: white;
    border-radius: 30px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    display: flex;
    overflow: hidden;
    min-height: 600px;
}

/* 左侧样式 */
.login-left {
    flex: 1;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: 48px;
    color: white;
    display: flex;
    flex-direction: column;
    position: relative;
    overflow: hidden;
}

.login-left::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 1px, transparent 1px);
    background-size: 30px 30px;
    animation: move 20s linear infinite;
}

@keyframes move {
    0% {
        transform: translate(0, 0);
    }

    100% {
        transform: translate(30px, 30px);
    }
}

.brand-info {
    position: relative;
    z-index: 1;
}

.logo {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 28px;
    font-weight: bold;
    margin-bottom: 60px;
}

.logo-icon {
    width: 32px;
    height: 32px;
}

.brand-info h2 {
    font-size: 36px;
    margin-bottom: 16px;
}

.brand-info>p {
    font-size: 16px;
    opacity: 0.9;
    margin-bottom: 48px;
}

.features {
    display: flex;
    flex-direction: column;
    gap: 24px;
}

.feature-item {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 14px;
}

.feature-item svg {
    width: 24px;
    height: 24px;
}

/* 右侧样式 */
.login-right {
    flex: 1;
    padding: 48px;
    background: white;
}

.form-container {
    height: 100%;
    display: flex;
    flex-direction: column;
}

.form-header {
    margin-bottom: 32px;
    text-align: center;
}

.form-header h2 {
    font-size: 28px;
    color: #333;
    margin-bottom: 8px;
}

.subtitle {
    color: #999;
    font-size: 14px;
}

.login-form {
    flex: 1;
}

::v-deep .el-form-item__label {
    font-weight: 500;
    color: #333;
    padding-bottom: 8px;
}

::v-deep .el-input__inner {
    height: 48px;
    line-height: 48px;
    border-radius: 12px;
    border: 1px solid #e0e0e0;
    transition: all 0.3s;
}

::v-deep .el-input__inner:focus {
    border-color: #667eea;
    box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.1);
}

.form-options {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;
}

.forgot-link {
    color: #667eea;
    font-size: 14px;
    text-decoration: none;
}

.forgot-link:hover {
    text-decoration: underline;
}

.submit-btn {
    width: 100%;
    height: 48px;
    border-radius: 12px;
    font-size: 16px;
    font-weight: 600;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border: none;
    margin-bottom: 16px;
}

.submit-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
}

.register-link {
    text-align: center;
    font-size: 14px;
    color: #666;
    margin-bottom: 24px;
}

.link {
    color: #667eea;
    text-decoration: none;
    font-weight: 500;
}

.link:hover {
    text-decoration: underline;
}

.social-login {
    margin-top: 8px;
}

.divider {
    text-align: center;
    position: relative;
    margin-bottom: 24px;
}

.divider::before,
.divider::after {
    content: '';
    position: absolute;
    top: 50%;
    width: calc(50% - 70px);
    height: 1px;
    background: #e0e0e0;
}

.divider::before {
    left: 0;
}

.divider::after {
    right: 0;
}

.divider span {
    background: white;
    padding: 0 16px;
    color: #999;
    font-size: 14px;
}

.social-icons {
    display: flex;
    justify-content: center;
    gap: 20px;
}

.social-icon {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    border: 1px solid #e0e0e0;
    background: white;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s;
}

.social-icon svg {
    width: 24px;
    height: 24px;
}

.social-icon.wechat {
    color: #07c160;
}

.social-icon.weibo {
    color: #e6162d;
}

.social-icon.github {
    color: #333;
}

.social-icon:hover {
    transform: translateY(-3px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

/* 响应式设计 */
@media (max-width: 768px) {
    .login-card {
        flex-direction: column;
    }

    .login-left {
        padding: 32px;
    }

    .login-right {
        padding: 32px;
    }

    .brand-info h2 {
        font-size: 28px;
    }

    .logo {
        margin-bottom: 32px;
    }

    .form-header h2 {
        font-size: 24px;
    }
}
</style>