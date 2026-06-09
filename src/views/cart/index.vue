<!-- views/User/Cart/index.vue -->
<template>
    <div class="cart-page">
        <div class="container">
            <h2 class="cart-title">我的购物车</h2>

            <el-card v-if="cartList.length > 0" class="cart-card">
                <!-- 购物车表格 -->
                <el-table :data="cartList" style="width: 100%" @selection-change="handleSelectionChange">
                    <el-table-column type="selection" width="55" />

                    <el-table-column label="商品信息" width="400">
                        <template slot-scope="scope">
                            <div class="cart-product">
                                <div class="product-image">
                                    <img :src="scope.row.image" :alt="scope.row.name" />
                                </div>
                                <div class="product-info">
                                    <div class="product-name">{{ scope.row.name }}</div>
                                    <div class="product-specs" v-if="scope.row.specs">
                                        {{ formatSpecs(scope.row.specs) }}
                                    </div>
                                </div>
                            </div>
                        </template>
                    </el-table-column>

                    <el-table-column label="单价" width="120">
                        <template slot-scope="scope">
                            <div class="product-price">
                                <span class="current">¥{{ scope.row.price }}</span>
                                <span v-if="scope.row.originalPrice" class="original">
                                    ¥{{ scope.row.originalPrice }}
                                </span>
                            </div>
                        </template>
                    </el-table-column>

                    <el-table-column label="数量" width="150">
                        <template slot-scope="scope">
                            <el-input-number v-model="scope.row.quantity" :min="1" :max="scope.row.stock" size="small"
                                @change="updateQuantity(scope.row)" />
                        </template>
                    </el-table-column>

                    <el-table-column label="小计" width="120">
                        <template slot-scope="scope">
                            <span class="subtotal">
                                ¥{{ (scope.row.price * scope.row.quantity).toFixed(2) }}
                            </span>
                        </template>
                    </el-table-column>

                    <el-table-column label="操作" width="100">
                        <template slot-scope="scope">
                            <el-button type="text" class="delete-btn" @click="deleteItem(scope.row)">
                                删除
                            </el-button>
                        </template>
                    </el-table-column>
                </el-table>

                <!-- 购物车底部 -->
                <div class="cart-footer">
                    <div class="cart-actions">
                        <el-checkbox :value="isAllSelected" @change="toggleSelectAll">
                            全选
                        </el-checkbox>
                        <el-button type="text" @click="deleteSelected">
                            删除选中商品
                        </el-button>
                        <el-button type="text" @click="clearCart">
                            清空购物车
                        </el-button>
                    </div>

                    <div class="cart-summary">
                        <div class="summary-item">
                            <span>已选商品</span>
                            <span class="count">{{ selectedCount }}件</span>
                        </div>
                        <div class="summary-item">
                            <span>总计</span>
                            <span class="total-price">¥{{ totalPrice.toFixed(2) }}</span>
                        </div>
                        <div class="summary-item">
                            <span>运费</span>
                            <span>{{ shippingFee > 0 ? `¥${shippingFee}` : '免运费' }}</span>
                        </div>
                        <div class="summary-item total">
                            <span>实付金额</span>
                            <span class="final-price">¥{{ finalPrice.toFixed(2) }}</span>
                        </div>

                        <el-button type="danger" size="large" class="checkout-btn" :disabled="selectedCount === 0"
                            @click="goToCheckout">
                            去结算
                        </el-button>
                    </div>
                </div>
            </el-card>

            <!-- 空购物车 -->
            <el-empty v-else description="购物车还是空的，快去逛逛吧！">
                <el-button type="primary" @click="goToHome">去首页逛逛</el-button>
            </el-empty>

            <!-- 推荐商品 -->
            <div class="recommend-section" v-if="cartList.length > 0">
                <h3 class="section-title">猜你喜欢</h3>
                <ProductList :products="recommendProducts" :layout="'grid'" />
            </div>
        </div>
    </div>
</template>

<script>
import { mapState, mapGetters, mapActions } from 'vuex'
import { getRecommendProducts } from '@/api/modules/product'
import ProductList from '@/components/business/ProductList'

export default {
    name: 'Cart',
    components: {
        ProductList
    },
    data() {
        return {
            selectedItems: [],
            recommendProducts: [],
            shippingFee: 0 // 运费，根据商品计算
        }
    },
    computed: {
        ...mapState('cart', ['cartList', 'loading']),
        ...mapGetters('cart', ['cartTotalPrice', 'cartTotalAmount']),

        // 选中的商品数量
        selectedCount() {
            return this.selectedItems.reduce((total, item) => total + item.quantity, 0)
        },

        // 选中的商品总价
        totalPrice() {
            return this.selectedItems.reduce((total, item) => {
                return total + (item.price * item.quantity)
            }, 0)
        },

        // 最终价格（含运费）
        finalPrice() {
            return this.totalPrice + this.shippingFee
        },

        // 是否全选
        isAllSelected() {
            return this.cartList.length > 0 &&
                this.selectedItems.length === this.cartList.length
        }
    },
    watch: {
        totalPrice() {
            // 根据总价计算运费
            this.calculateShippingFee()
        }
    },
    async created() {
        await this.getCartList()
        await this.fetchRecommendProducts()
        this.calculateShippingFee()
    },
    methods: {
        ...mapActions('cart', ['getCartList', 'updateQuantity', 'deleteItem', 'clearCart']),

        // 格式化规格信息
        formatSpecs(specs) {
            if (!specs) return ''
            return Object.values(specs).join('，')
        },

        // 处理选择变化
        handleSelectionChange(selection) {
            this.selectedItems = selection
        },

        // 更新数量（防抖）
        updateQuantity: debounce(async function (item) {
            try {
                await this.updateQuantity({ id: item.id, quantity: item.quantity })
                this.$message.success('更新成功')
            } catch (error) {
                this.$message.error('更新失败')
            }
        }, 500),

        // 删除单个商品
        async deleteItem(item) {
            try {
                await this.$confirm('确定要删除该商品吗？', '提示', {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning'
                })

                await this.deleteItem(item.id)
                this.$message.success('删除成功')

                // 更新推荐商品
                await this.fetchRecommendProducts()
            } catch (error) {
                if (error !== 'cancel') {
                    this.$message.error('删除失败')
                }
            }
        },

        // 删除选中商品
        async deleteSelected() {
            if (this.selectedItems.length === 0) {
                this.$message.warning('请先选择商品')
                return
            }

            try {
                await this.$confirm(`确定要删除选中的 ${this.selectedCount} 件商品吗？`, '提示', {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning'
                })

                // 批量删除
                const promises = this.selectedItems.map(item => this.deleteItem(item.id))
                await Promise.all(promises)
                this.$message.success('删除成功')

                // 清空选中
                this.selectedItems = []

                // 更新推荐商品
                await this.fetchRecommendProducts()
            } catch (error) {
                if (error !== 'cancel') {
                    this.$message.error('删除失败')
                }
            }
        },

        // 全选/取消全选
        toggleSelectAll(selected) {
            // 触发表格的全选
            this.$refs.table && this.$refs.table.toggleAllSelection()
        },

        // 计算运费
        calculateShippingFee() {
            if (this.totalPrice >= 99) {
                this.shippingFee = 0
            } else {
                this.shippingFee = 10
            }
        },

        // 获取推荐商品
        async fetchRecommendProducts() {
            try {
                // 根据购物车商品推荐
                const productIds = this.cartList.map(item => item.productId)
                const res = await getRecommendProducts({ productIds, limit: 4 })
                this.recommendProducts = res.data
            } catch (error) {
                console.error('获取推荐商品失败:', error)
            }
        },

        // 去结算
        goToCheckout() {
            if (this.selectedItems.length === 0) {
                this.$message.warning('请选择要结算的商品')
                return
            }

            // 跳转到订单确认页
            this.$router.push({
                path: '/order/confirm',
                query: {
                    items: JSON.stringify(this.selectedItems)
                }
            })
        },

        goToHome() {
            this.$router.push('/')
        }
    }
}

// 防抖函数
function debounce(fn, delay) {
    let timer = null
    return function (...args) {
        if (timer) clearTimeout(timer)
        timer = setTimeout(() => {
            fn.apply(this, args)
        }, delay)
    }
}
</script>

<style lang="scss" scoped>
.cart-page {
    padding: 20px 0;

    .container {
        max-width: 1200px;
        margin: 0 auto;
    }

    .cart-title {
        font-size: 24px;
        margin-bottom: 20px;
        color: #333;
    }

    .cart-card {
        margin-bottom: 30px;

        .cart-product {
            display: flex;
            gap: 15px;

            .product-image {
                width: 80px;
                height: 80px;
                border: 1px solid #eee;

                img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }
            }

            .product-info {
                flex: 1;

                .product-name {
                    font-size: 14px;
                    color: #333;
                    margin-bottom: 8px;
                    line-height: 1.4;
                }

                .product-specs {
                    font-size: 12px;
                    color: #999;
                }
            }
        }

        .product-price {
            .current {
                color: #e4393c;
                font-weight: bold;
            }

            .original {
                margin-left: 5px;
                font-size: 12px;
                color: #999;
                text-decoration: line-through;
            }
        }

        .subtotal {
            color: #e4393c;
            font-weight: bold;
        }

        .delete-btn {
            color: #999;

            &:hover {
                color: #e4393c;
            }
        }

        .cart-footer {
            margin-top: 20px;
            padding-top: 20px;
            border-top: 1px solid #eee;
            display: flex;
            justify-content: space-between;
            align-items: center;

            .cart-actions {
                display: flex;
                gap: 20px;
            }

            .cart-summary {
                text-align: right;

                .summary-item {
                    margin-bottom: 10px;

                    span {
                        display: inline-block;
                        min-width: 80px;
                        text-align: left;
                    }

                    .count {
                        color: #e4393c;
                        font-weight: bold;
                        font-size: 16px;
                    }

                    .total-price,
                    .final-price {
                        font-size: 18px;
                        font-weight: bold;
                    }

                    .total-price {
                        color: #e4393c;
                    }

                    .final-price {
                        color: #ff6b6b;
                        font-size: 24px;
                    }

                    &.total {
                        margin-bottom: 20px;
                        padding-top: 10px;
                        border-top: 1px dashed #eee;
                    }
                }

                .checkout-btn {
                    width: 200px;
                    height: 44px;
                    font-size: 16px;
                }
            }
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