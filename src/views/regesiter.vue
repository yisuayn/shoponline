<template>
    <div class="register-container">
        <div class="register-card">
            <!-- 左侧装饰区域 -->
            <div class="register-left">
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
                    <h2>创建新账户</h2>
                    <p>加入我们，享受优质购物体验</p>
                    <div class="benefits">
                        <div class="benefit-item">
                            <svg viewBox="0 0 24 24" fill="none">
                                <path d="M20 6L9 17L4 12" stroke="currentColor" stroke-width="2"
                                    stroke-linecap="round" />
                            </svg>
                            <span>新用户专享优惠券</span>
                        </div>
                        <div class="benefit-item">
                            <svg viewBox="0 0 24 24" fill="none">
                                <path d="M20 6L9 17L4 12" stroke="currentColor" stroke-width="2"
                                    stroke-linecap="round" />
                            </svg>
                            <span>积分兑换好礼</span>
                        </div>
                        <div class="benefit-item">
                            <svg viewBox="0 0 24 24" fill="none">
                                <path d="M20 6L9 17L4 12" stroke="currentColor" stroke-width="2"
                                    stroke-linecap="round" />
                            </svg>
                            <span>会员专属折扣</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 右侧表单区域 -->
            <div class="register-right">
                <div class="form-container">
                    <div class="form-header">
                        <h2>注册新账号</h2>
                        <p class="subtitle">填写信息，快速注册</p>
                    </div>

                    <el-form ref="registerForm" :model="registerForm" :rules="registerRules" label-position="right"
                        class="register-form" :label-width="labelWidth">
                        <el-form-item label="用户名" prop="username">
                            <el-input v-model="registerForm.username" placeholder="请输入用户名（2-12位）"
                                prefix-icon="el-icon-user" size="large" />
                        </el-form-item>

                        <el-form-item label="邮箱" prop="email">
                            <el-input v-model="registerForm.email" placeholder="请输入邮箱" prefix-icon="el-icon-message"
                                size="large" />
                        </el-form-item>

                        <el-form-item label="手机号" prop="phone">
                            <el-input v-model="registerForm.phone" placeholder="请输入手机号" prefix-icon="el-icon-phone"
                                size="large" />
                        </el-form-item>

                        <el-form-item label="密码" prop="password">
                            <el-input v-model="registerForm.password" type="password" placeholder="请输入密码（6-20位，包含字母和数字）"
                                prefix-icon="el-icon-lock" size="large" show-password />
                            <div class="password-strength" v-if="registerForm.password">
                                <div class="strength-bar">
                                    <div :class="['strength-level', strengthClass]" :style="{ width: strengthPercent }">
                                    </div>
                                </div>
                                <span class="strength-text">{{ strengthText }}</span>
                            </div>
                        </el-form-item>

                        <el-form-item label="确认密码" prop="confirmPassword">
                            <el-input v-model="registerForm.confirmPassword" type="password" placeholder="请再次输入密码"
                                prefix-icon="el-icon-lock" size="large" show-password />
                        </el-form-item>

                        <el-form-item prop="agree" label-width="40px">
                            <el-checkbox v-model="registerForm.agree">
                                我已阅读并同意
                                <a href="javascript:;" class="link" @click="showAgreement">《用户协议》</a>
                                和
                                <a href="javascript:;" class="link" @click="showPrivacy">《隐私政策》</a>
                            </el-checkbox>
                        </el-form-item>

                        <el-button type="primary" size="large" :loading="registerLoading" @click="handleRegister"
                            class="submit-btn">
                            注册
                        </el-button>

                        <div class="login-link">
                            已有账户？
                            <router-link to="/login" class="link">立即登录</router-link>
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
    name: 'Register',
    data() {
        // 自定义验证：确认密码
        const validateConfirmPassword = (rule, value, callback) => {
            if (value !== this.registerForm.password) {
                callback(new Error('两次输入密码不一致'))
            } else {
                callback()
            }
        }

        return {
            labelWidth: "100px",
            registerLoading: false,
            registerForm: {
                username: '',
                email: '',
                phone: '',
                password: '',
                confirmPassword: '',
                agree: false
            },
            registerRules: {
                username: [
                    { required: true, message: '请输入用户名', trigger: 'blur' },
                    { min: 2, max: 12, message: '用户名长度为2-12位', trigger: 'blur' },
                    { pattern: /^[a-zA-Z0-9\u4e00-\u9fa5]+$/, message: '用户名只能包含字母、数字或中文', trigger: 'blur' }
                ],
                email: [
                    { required: true, message: '请输入邮箱', trigger: 'blur' },
                    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
                ],
                phone: [
                    { required: true, message: '请输入手机号', trigger: 'blur' },
                    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
                ],
                password: [
                    { required: true, message: '请输入密码', trigger: 'blur' },
                    { min: 6, max: 20, message: '密码长度为6-20位', trigger: 'blur' },
                    { pattern: /^(?=.*[a-zA-Z])(?=.*\d)/, message: '密码必须包含字母和数字', trigger: 'blur' }
                ],
                confirmPassword: [
                    { required: true, message: '请确认密码', trigger: 'blur' },
                    { validator: validateConfirmPassword, trigger: 'blur' }
                ],
                agree: [
                    {
                        validator: (rule, value, callback) => {
                            if (!value) {
                                callback(new Error('请阅读并同意用户协议'))
                            } else {
                                callback()
                            }
                        }, trigger: 'change'
                    }
                ]
            }
        }
    },
    computed: {
        strengthClass() {
            const strength = this.checkPasswordStrength(this.registerForm.password)
            if (strength === 'weak') return 'weak'
            if (strength === 'medium') return 'medium'
            if (strength === 'strong') return 'strong'
            return ''
        },
        strengthPercent() {
            const strength = this.checkPasswordStrength(this.registerForm.password)
            if (strength === 'weak') return '33%'
            if (strength === 'medium') return '66%'
            if (strength === 'strong') return '100%'
            return '0%'
        },
        strengthText() {
            const strength = this.checkPasswordStrength(this.registerForm.password)
            if (strength === 'weak') return '弱'
            if (strength === 'medium') return '中'
            if (strength === 'strong') return '强'
            return ''
        },
    },
    mounted() {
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
        // 检查密码强度
        checkPasswordStrength(password) {
            if (!password) return ''

            let strength = 0
            // 包含字母
            if (/[a-zA-Z]/.test(password)) strength++
            // 包含数字
            if (/\d/.test(password)) strength++
            // 包含特殊字符
            if (/[^a-zA-Z0-9]/.test(password)) strength++
            // 长度大于8
            if (password.length >= 8) strength++

            if (strength <= 1) return 'weak'
            if (strength === 2) return 'medium'
            return 'strong'
        },

        async handleRegister() {
            try {
                await this.$refs.registerForm.validate()
                this.registerLoading = true

                // 模拟注册API请求
                const response = await authAPI.register({
                    username: this.registerForm.username,
                    email: this.registerForm.email,
                    phone: this.registerForm.phone,
                    password: this.registerForm.password,
                    confirmPassword: this.registerForm.confirmPassword
                })

                if (response.success) {
                    this.$message.success('注册成功！请登录')
                    // 跳转到登录页
                    setTimeout(() => {
                        this.$router.push('/login')
                    }, 1500)
                } else {
                    this.$message.error(response.message || '注册失败，请重试')
                }

                this.registerLoading = false
            } catch (error) {
                this.$elementMessage.error(error.message || '注册失败');
                this.registerLoading = false
            }
        },

        showAgreement() {
            this.$alert('这是用户协议内容...', '用户协议', {
                confirmButtonText: '确定',
                dangerouslyUseHTMLString: true
            })
        },

        showPrivacy() {
            this.$alert('这是隐私政策内容...', '隐私政策', {
                confirmButtonText: '确定'
            })
        }
    }
}
</script>

<style scoped>
.register-container {
    min-height: 100vh;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
}

.register-card {
    width: 1000px;
    max-width: 100%;
    background: white;
    border-radius: 30px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    display: flex;
    overflow: hidden;
    min-height: 700px;
}

/* 左侧样式 */
.register-left {
    flex: 1;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: 48px;
    color: white;
    display: flex;
    flex-direction: column;
    position: relative;
    overflow: hidden;
}

.register-left::before {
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

.benefits {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.benefit-item {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 14px;
}

.benefit-item svg {
    width: 20px;
    height: 20px;
}

/* 右侧样式 */
.register-right {
    flex: 1;
    padding: 48px;
    background: white;
    overflow-y: auto;
}

.form-container {
    height: 100%;
    display: flex;
    flex-direction: column;
}

.form-header {
    margin-bottom: 24px;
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

.register-form {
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

.password-strength {
    margin-top: 8px;
}

.strength-bar {
    height: 4px;
    background: #f0f0f0;
    border-radius: 2px;
    overflow: hidden;
    margin-bottom: 4px;
}

.strength-level {
    height: 100%;
    transition: all 0.3s;
}

.strength-level.weak {
    background: #f56c6c;
    width: 33%;
}

.strength-level.medium {
    background: #e6a23c;
    width: 66%;
}

.strength-level.strong {
    background: #67c23a;
    width: 100%;
}

.strength-text {
    font-size: 12px;
    color: #999;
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

.login-link {
    text-align: center;
    font-size: 14px;
    color: #666;
}

.link {
    color: #667eea;
    text-decoration: none;
    font-weight: 500;
    cursor: pointer;
}

.link:hover {
    text-decoration: underline;
}

/* 响应式设计 */
@media (max-width: 768px) {
    .register-card {
        flex-direction: column;
    }

    .register-left {
        padding: 32px;
    }

    .register-right {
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