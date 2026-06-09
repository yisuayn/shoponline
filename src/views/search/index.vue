<!-- views/Search/index.vue -->
<template>
    <div class="search-page">
        <div class="container">
            <!-- 搜索结果 -->
            <div class="search-result">
                <div class="result-header">
                    <span class="result-count">
                        找到约 {{ total }} 件商品
                    </span>

                    <!-- 排序方式 -->
                    <div class="sort-options">
                        <span :class="{ active: sortType === 'default' }" @click="sortBy('default')">
                            综合排序
                        </span>
                        <span :class="{ active: sortType === 'sales' }" @click="sortBy('sales')">
                            销量
                        </span>
                        <span :class="{ active: sortType === 'price' }" @click="sortBy('price')">
                            价格
                            <i class="el-icon-caret-top"
                                :class="{ active: sortOrder === 'asc' && sortType === 'price' }"></i>
                            <i class="el-icon-caret-bottom"
                                :class="{ active: sortOrder === 'desc' && sortType === 'price' }"></i>
                        </span>
                        <span :class="{ active: sortType === 'time' }" @click="sortBy('time')">
                            新品
                        </span>
                    </div>
                </div>

                <!-- 商品列表 -->
                <div class="product-list" v-loading="loading">
                    <div v-for="product in productList" :key="product.id" class="product-item"
                        @click="goToDetail(product.id,product.skuCode)">
                        <div class="product-image">
                            <img :src="product.mainImage" :alt="product.name" />
                            <div class="product-tag" v-if="product.brandName">{{ product.brandName }}</div>
                        </div>
                        <div class="product-info">
                            <h4 class="product-name">{{ product.productName }}</h4>
                            <p class="product-name">{{ product.summary }}</p>
                            <div class="product-price">
                                <span class="current">¥{{ product.price }}</span>
                                <span class="original" v-if="product.originalPrice">
                                    ¥{{ product.originalPrice }}
                                </span>
                            </div>
                            <div class="product-sales">
                                已售 {{ product.soldCount }} 件
                            </div>
                        </div>
                    </div>
                </div>

                <!-- 分页 -->
                <!-- <div class="pagination" v-if="total > 0">
                    <el-pagination background layout="prev, pager, next" :total="total" :page-size="pageSize"
                        :current-page="currentPage" @current-change="handlePageChange" />
                </div> -->

                <!-- 空状态 -->
                <el-empty v-if="!loading && productList.length === 0" description="没有找到相关商品">
                    <el-button type="primary" @click="goToHome">返回首页</el-button>
                </el-empty>
            </div>
        </div>
    </div>
</template>

<script>
import { mapState } from 'vuex';
import "./index.scss"

export default {
    name: 'Search',
    data() {
        return {
            // productList: [], 
            sortType: 'default', // default, sales, price, time
            sortOrder: 'desc', // asc, desc
            loading: false,
            hotKeywords: ['手机', '电脑', '女装', '图书', '美妆']
        }
    },
    computed: {
        ...mapState({
            searchResult: (state) => state.search.searchlist,
        }),
        // 商品列表
        productList() {
            return this.searchResult?.list || [];
        },

        // 总数
        total() {
            return this.searchResult?.total || 0;
        },

        // 当前页
        currentPage() {
            return this.searchResult?.page || 1;
        },

        // 总页数
        totalPages() {
            return this.searchResult?.totalPages || 0;
        }
    },
    watch: {
        '$route.query.keyword': {
            handler(newVal) {
                if (newVal) {
                    this.keyword = newVal
                    this.currentPage = 1
                    this.fetchSearchResults()
                }
            },
            immediate: true
        }
    },
    methods: {
        async fetchSearchResults() {
            if (!this.keyword) return

            this.loading = true

            try {
                const params = {
                    keyword: this.keyword,
                    page: this.currentPage,
                    pageSize: this.pageSize,
                    sortType: this.sortType,
                    sortOrder: this.sortOrder
                }

                const res = await searchProducts(params)
                this.productList = res.data.list
                this.total = res.data.total
            } catch (error) {
                console.error('搜索失败:', error)
                this.$message.error('搜索失败')
            } finally {
                this.loading = false
            }
        },

        sortBy(type) {
            if (this.sortType === type && type === 'price') {
                // 切换价格排序顺序
                this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc'
            } else {
                this.sortType = type
                this.sortOrder = type === 'price' ? 'asc' : 'desc'
            }

            this.currentPage = 1
            this.fetchSearchResults()
        },

        handlePageChange(page) {
            this.currentPage = page
            this.fetchSearchResults()
            // 滚动到顶部
            window.scrollTo({ top: 0, behavior: 'smooth' })
        },

        goToDetail(id,skuCode) {            
            this.$router.push({
                name: 'ProductDetail',
                params: { id: id || undefined },
                query: {}
            })
            // const productparams = {
            //     id:id
            // };
            // this.$store.dispatch("getProductDetail",productparams)
        },

        goToHome() {
            this.$router.push('/')
        }
    }
}
</script>
