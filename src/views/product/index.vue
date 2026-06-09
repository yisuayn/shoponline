<!-- views/Product/Detail/index.vue -->
<template>
    <div class="product-detail">
        <div class="container">
            <!-- 面包屑导航 -->
            <div class="breadcrumb">
                <el-breadcrumb separator="/">
                    <el-breadcrumb-item v-for="(cat, index) in categories" :key="index"
                        :to="{ path: `/category/${cat.id}` }">
                        {{ cat.name }}
                    </el-breadcrumb-item>
                    <el-breadcrumb-item>{{ product.brandName }}</el-breadcrumb-item>
                </el-breadcrumb>
            </div>

            <!-- 商品基本信息 -->
            <div class="product-info">
                <!-- 左侧图片区域 -->
                <div class="product-gallery">
                    <ProductGallery :images="product.image" :main-image="currentImage" @change="handleImageChange" />
                </div>

                <!-- 右侧商品详情 -->
                <div class="product-details">
                    <h1 class="product-name">{{ product.brandName }}</h1>

                    <div class="product-subtitle" v-if="product.productName">
                        {{ product.productName }}
                    </div>

                    <!-- 价格区域 -->
                    <div class="product-price">
                        <div class="price-item">
                            <span class="label">价格</span>
                            <div class="price-info">
                                <span class="current-price">¥{{ product.price }}</span>
                                <span class="original-price" v-if="product.originalPrice">
                                    ¥{{ product.originalPrice }}
                                </span>
                                <span class="discount" v-if="product.discount">
                                    {{ product.discount }}折
                                </span>
                            </div>
                        </div>

                        <div class="price-item" v-if="product.activityPrice">
                            <span class="label">活动价</span>
                            <div class="price-info">
                                <span class="activity-price">¥{{ product.activityPrice }}</span>
                                <span class="price-tag">限时优惠</span>
                            </div>
                        </div>

                        <div class="price-item">
                            <span class="label">销量</span>
                            <span class="sales">{{ product.ratingCount }}件</span>
                        </div>

                        <div class="price-item">
                            <span class="label">评价</span>
                            <span class="rating">
                                <el-rate v-model="product.rating" disabled show-score text-color="#ff9900" />
                            </span>
                        </div>
                    </div>

                    <!-- 配送信息 -->
                    <div class="delivery-info">
                        <div class="info-item">
                            <span class="label">配送至</span>
                            <span class="content">
                                {{ selectedAddress }}
                                <el-button type="text" @click="showAddressDialog">修改</el-button>
                            </span>
                        </div>
                        <div class="info-item">
                            <span class="label">运费</span>
                            <span class="content">
                                {{ product.freeShipping ? '免运费' : `¥${product.shippingFee}` }}
                            </span>
                        </div>
                        <div class="info-item">
                            <span class="label">服务</span>
                            <span class="content">
                                <span class="service-tag">正品保证</span>
                                <span class="service-tag">7天无理由退货</span>
                                <span class="service-tag">极速退款</span>
                            </span>
                        </div>
                    </div>

                    <!-- 规格选择 -->
                    <div class="spec-section">
                        <div v-for="spec in product.specs" :key="spec.id" class="spec-group">
                            <div class="spec-label">{{ spec.name }}：</div>
                            <div class="spec-options">
                                <span v-for="option in spec.options" :key="option.id" :class="[
                                    'spec-option',
                                    {
                                        active: selectedSpecs[spec.id] === option.id,
                                        disabled: !option.available
                                    }
                                ]" @click="selectSpec(spec.id, option.id)">
                                    {{ option.name }}
                                    <span v-if="option.priceDiff" class="price-diff">
                                        {{ option.priceDiff > 0 ? `+¥${option.priceDiff}` : `-¥${-option.priceDiff}` }}
                                    </span>
                                </span>
                            </div>
                        </div>
                    </div>

                    <!-- 购买数量 -->
                    <div class="quantity-section">
                        <div class="quantity-label">数量：</div>
                        <div class="quantity-control">
                            <el-input-number v-model="quantity" :min="1" :max="product.stock"
                                :disabled="product.stock === 0" />
                            <span class="stock">库存 {{ product.stock }} 件</span>
                        </div>
                    </div>

                    <!-- 操作按钮 -->
                    <div class="action-buttons">
                        <el-button type="danger" size="large" :loading="addingToCart" @click="addToCart">
                            <i class="el-icon-shopping-cart-2"></i>
                            加入购物车
                        </el-button>
                        <el-button type="primary" size="large" @click="buyNow">
                            立即购买
                        </el-button>
                        <el-button size="large" :class="{ active: isCollected }" @click="toggleCollect">
                            <i :class="isCollected ? 'el-icon-star-on' : 'el-icon-star-off'"></i>
                            {{ isCollected ? '已收藏' : '收藏' }}
                        </el-button>
                    </div>

                    <!-- 分享 -->
                    <div class="share-section">
                        <span>分享到：</span>
                        <div class="share-icons">
                            <i class="el-icon-share"></i>
                            <i class="el-icon-mobile-phone"></i>
                            <i class="el-icon-chat-dot-square"></i>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 商品详情标签页 -->
            <div class="product-tabs">
                <el-tabs v-model="activeTab">
                    <el-tab-pane label="商品详情" name="detail">
                        <div class="product-description" v-html="product.description"></div>
                    </el-tab-pane>

                    <el-tab-pane label="规格参数" name="params">
                        <ProductParams :params="product.params" />
                    </el-tab-pane>

                    <el-tab-pane label="用户评价" name="reviews">
                        <ProductReviews :product-id="productId" :rating="product.rating"
                            :review-count="product.reviewCount" />
                    </el-tab-pane>

                    <el-tab-pane label="售后保障" name="guarantee">
                        <ProductGuarantee />
                    </el-tab-pane>
                </el-tabs>
            </div>

            <!-- 推荐商品 -->
            <div class="recommend-section">
                <h3 class="section-title">看了又看</h3>
                <ProductList :products="recommendProducts" :layout="'horizontal'" />
            </div>
        </div>

        <!-- 地址选择弹窗 -->
        <AddressDialog :visible.sync="addressDialogVisible" @confirm="handleAddressConfirm" />
    </div>
</template>

<script>
// import { getProductDetail, addToCart, toggleCollect, getRecommendProducts } from '@/api/modules/product'
import ProductGallery from '@/components/productmodule/ProductGallery.vue'
import ProductParams from '@/components/productmodule/ProductParams.vue'
import ProductReviews from '@/components/productmodule/ProductReviews.vue'
import ProductGuarantee from '@/components/productmodule/ProductGuarantee.vue'
import ProductList from '@/components/productmodule/ProductList.vue'
import AddressDialog from '@/components/business/addressManagement/AddressDialog.vue'
import { mapState } from 'vuex'
import { ProductApi } from '@/api'

export default {
    name: 'ProductDetail',
    components: {
        ProductGallery,
        ProductParams,
        ProductReviews,
        ProductGuarantee,
        ProductList,
        AddressDialog
    },
    data() {
        return {
            product:[],
            currentImage: '',
            selectedSpecs: {}, // 选中的规格
            quantity: 1,
            activeTab: 'detail',
            addingToCart: false,
            isCollected: false,
            addressDialogVisible: false,
            selectedAddress: '请选择收货地址',
            recommendProducts: [],
            categories: []
        }
    },
    async created() {
        this.productId = this.$route.params.id || this.$route.query.id;
        if (this.productId) {
            await this.fetchProductDetail(this.productId);
        } else {
            this.$message.error('商品ID不存在')
        }
    },
    computed: {
        // ...mapState('user', ['userInfo']),
        // ...mapState('cart', ['cartList']),
        // ...mapState({ productdetail: (state) => state.product.detail }),
        // // 商品详情
        // product() {           
        //     return this.productdetail|| [];
        // },
        // productid(){
        //     return this.productdetail.id
        // },

        // 计算当前规格对应的价格
        currentPrice() {
            let basePrice = this.product.activityPrice || this.product.price
            let specPrice = 0

            // 计算规格附加价格
            for (const specId in this.selectedSpecs) {
                const spec = this.product.specs.find(s => s.id === parseInt(specId))
                if (spec) {
                    const option = spec.options.find(o => o.id === this.selectedSpecs[specId])
                    if (option && option.priceDiff) {
                        specPrice += option.priceDiff
                    }
                }
            }

            return (basePrice + specPrice).toFixed(2)
        }
    },
    watch: {
        // 监听规格变化，更新库存
        selectedSpecs: {
            handler() {
                this.updateStockBySpecs()
            },
            deep: true
        }
    },
    methods: {
        async fetchProductDetail(){
            try{
                const res = await ProductApi.ReqDetail(this.productId);
                this.product = res.data;
            }catch (error) {
                console.error('商品查询失败:', error)
            }
        },
        // async fetchRecommendProducts() {
        //     try {
        //         const res = await getRecommendProducts(this.productId)
        //         this.recommendProducts = res.data
        //     } catch (error) {
        //         console.error('获取推荐商品失败:', error)
        //     }
        // },

        // async checkCollectStatus() {
        //     if (!this.userInfo.token) return

        //     try {
        //         const res = await checkCollectStatus(this.productId)
        //         this.isCollected = res.data.isCollected
        //     } catch (error) {
        //         console.error('检查收藏状态失败:', error)
        //     }
        // },

        handleImageChange(image) {
            this.currentImage = image
        },

        selectSpec(specId, optionId) {
            const spec = this.product.specs.find(s => s.id === specId)
            const option = spec.options.find(o => o.id === optionId)

            if (!option.available) {
                this.$message.warning('该规格已售罄')
                return
            }

            this.$set(this.selectedSpecs, specId, optionId)
        },

        // updateStockBySpecs() {
        //     // 根据选中的规格更新库存
        //     // 实际项目中需要调用后端接口获取当前规格组合的库存
        //     // 这里简化处理
        //     if (this.product.specs && this.product.specs.length) {
        //         // 模拟库存查询
        //         this.product.stock = 100
        //     }
        // },

        async addToCart() {
            if (this.product.stock === 0) {
                this.$message.warning('商品已售罄')
                return
            }

            this.addingToCart = true

            try {
                const params = {
                    productId: this.product.id,
                    quantity: this.quantity,
                    specs: this.selectedSpecs
                }

                await addToCart(params)
                this.$message.success('已加入购物车')

                // 更新购物车数量
                this.$store.dispatch('cart/getCartList')

                // 显示购物车提示
                this.showCartTip()
            } catch (error) {
                this.$message.error('加入购物车失败')
            } finally {
                this.addingToCart = false
            }
        },

        showCartTip() {
            const h = this.$createElement
            this.$notify({
                title: '添加成功',
                message: h('div', [
                    h('p', '商品已成功加入购物车'),
                    h('el-button', {
                        props: { type: 'primary', size: 'small' },
                        on: {
                            click: () => {
                                this.$router.push('/cart')
                                this.$notify.close()
                            }
                        }
                    }, '去购物车结算')
                ]),
                type: 'success',
                duration: 3000
            })
        },

        buyNow() {
            if (this.product.stock === 0) {
                this.$message.warning('商品已售罄')
                return
            }

            // 跳转到订单确认页
            this.$router.push({
                path: '/order/confirm',
                query: {
                    productId: this.product.id,
                    quantity: this.quantity,
                    specs: JSON.stringify(this.selectedSpecs)
                }
            })
        },

        async toggleCollect() {
            if (!this.userInfo.token) {
                this.$message.warning('请先登录')
                this.$router.push('/login')
                return
            }

            try {
                await toggleCollect(this.product.id)
                this.isCollected = !this.isCollected
                this.$message.success(this.isCollected ? '收藏成功' : '取消收藏')
            } catch (error) {
                this.$message.error('操作失败')
            }
        },

        showAddressDialog() {
            this.addressDialogVisible = true
        },

        handleAddressConfirm(address) {
            this.selectedAddress = `${address.province} ${address.city} ${address.district} ${address.detail}`
            this.addressDialogVisible = false
        }
    }
}
</script>

<style lang="scss" scoped>
.product-detail {
    padding: 20px 0;

    .container {
        max-width: 1200px;
        margin: 0 auto;
    }

    .breadcrumb {
        margin-bottom: 20px;
    }

    .product-info {
        display: flex;
        gap: 40px;
        margin-bottom: 40px;

        .product-gallery {
            width: 400px;
            flex-shrink: 0;
        }

        .product-details {
            flex: 1;

            .product-name {
                font-size: 24px;
                font-weight: bold;
                margin: 0 0 10px;
                color: #333;
            }

            .product-subtitle {
                color: #999;
                font-size: 14px;
                margin-bottom: 20px;
            }

            .product-price {
                background: #f5f5f5;
                padding: 15px;
                margin-bottom: 20px;

                .price-item {
                    display: flex;
                    margin-bottom: 10px;

                    &:last-child {
                        margin-bottom: 0;
                    }

                    .label {
                        width: 60px;
                        color: #999;
                    }

                    .price-info {
                        flex: 1;

                        .current-price {
                            font-size: 24px;
                            color: #e4393c;
                            font-weight: bold;
                            margin-right: 10px;
                        }

                        .original-price {
                            color: #999;
                            text-decoration: line-through;
                            margin-right: 10px;
                        }

                        .discount {
                            color: #ff9800;
                        }

                        .activity-price {
                            font-size: 24px;
                            color: #ff6b6b;
                            font-weight: bold;
                            margin-right: 10px;
                        }

                        .price-tag {
                            background: #ff6b6b;
                            color: #fff;
                            padding: 2px 6px;
                            border-radius: 2px;
                            font-size: 12px;
                        }
                    }

                    .sales {
                        color: #666;
                    }

                    .rating {
                        display: inline-block;
                    }
                }
            }

            .delivery-info {
                background: #fafafa;
                padding: 15px;
                margin-bottom: 20px;

                .info-item {
                    display: flex;
                    margin-bottom: 10px;

                    .label {
                        width: 80px;
                        color: #999;
                    }

                    .content {
                        flex: 1;
                        color: #666;

                        .service-tag {
                            display: inline-block;
                            margin-right: 10px;
                            color: #999;
                            font-size: 12px;
                        }
                    }
                }
            }

            .spec-section {
                margin-bottom: 20px;

                .spec-group {
                    margin-bottom: 20px;
                    display: flex;

                    .spec-label {
                        width: 80px;
                        color: #666;
                        line-height: 32px;
                    }

                    .spec-options {
                        flex: 1;
                        display: flex;
                        flex-wrap: wrap;
                        gap: 10px;

                        .spec-option {
                            padding: 6px 15px;
                            border: 1px solid #ddd;
                            cursor: pointer;
                            transition: all 0.3s;
                            position: relative;

                            &:hover:not(.disabled) {
                                border-color: #e4393c;
                                color: #e4393c;
                            }

                            &.active {
                                border-color: #e4393c;
                                background: #fff0f0;
                                color: #e4393c;
                                position: relative;

                                &::after {
                                    content: '';
                                    position: absolute;
                                    right: 0;
                                    bottom: 0;
                                    width: 0;
                                    height: 0;
                                    border-style: solid;
                                    border-width: 0 0 16px 16px;
                                    border-color: transparent transparent #e4393c transparent;
                                }
                            }

                            &.disabled {
                                background: #f5f5f5;
                                color: #ccc;
                                cursor: not-allowed;
                                text-decoration: line-through;
                            }

                            .price-diff {
                                font-size: 12px;
                                color: #e4393c;
                                margin-left: 5px;
                            }
                        }
                    }
                }
            }

            .quantity-section {
                display: flex;
                align-items: center;
                margin-bottom: 30px;

                .quantity-label {
                    width: 80px;
                    color: #666;
                }

                .quantity-control {
                    flex: 1;

                    .stock {
                        margin-left: 15px;
                        color: #999;
                    }
                }
            }

            .action-buttons {
                display: flex;
                gap: 15px;
                margin-bottom: 20px;

                .el-button {
                    min-width: 140px;

                    &.active {
                        color: #ff9800;
                        border-color: #ff9800;
                    }
                }
            }

            .share-section {
                display: flex;
                align-items: center;
                gap: 10px;

                span {
                    color: #999;
                }

                .share-icons {
                    display: flex;
                    gap: 15px;

                    i {
                        font-size: 20px;
                        color: #999;
                        cursor: pointer;

                        &:hover {
                            color: #e4393c;
                        }
                    }
                }
            }
        }
    }

    .product-tabs {
        margin-bottom: 40px;

        .product-description {
            padding: 20px;
            line-height: 1.8;
        }
    }

    .recommend-section {
        .section-title {
            font-size: 18px;
            margin-bottom: 20px;
            padding-bottom: 10px;
            border-bottom: 2px solid #e4393c;
            display: inline-block;
        }
    }
}
</style>