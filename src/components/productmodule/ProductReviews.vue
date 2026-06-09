<template>
    <div class="product-reviews">
        <!-- 评价概览 -->
        <div class="reviews-summary">
            <div class="rating-summary">
                <div class="rating-score">
                    <span class="score">{{ rating }}</span>
                    <el-rate v-model="rating" disabled text-color="#ff9900" />
                </div>
                <div class="review-count">{{ reviewCount }}条评价</div>
            </div>
            <div class="rating-tags">
                <span v-for="tag in ratingTags" :key="tag.name" :class="['tag', { active: selectedTag === tag.name }]"
                    @click="filterByTag(tag.name)">
                    {{ tag.name }} ({{ tag.count }})
                </span>
            </div>
        </div>

        <!-- 评价列表 -->
        <div class="reviews-list" v-loading="loading">
            <div v-for="review in reviews" :key="review.id" class="review-item">
                <div class="review-header">
                    <div class="user-info">
                        <el-avatar :size="40" :src="review.userAvatar" />
                        <span class="username">{{ review.userName }}</span>
                    </div>
                    <div class="review-rating">
                        <el-rate v-model="review.rating" disabled />
                        <span class="review-time">{{ review.createTime }}</span>
                    </div>
                </div>
                <div class="review-content">{{ review.content }}</div>
                <div class="review-images" v-if="review.images && review.images.length">
                    <el-image v-for="(img, idx) in review.images" :key="idx" :src="img" fit="cover"
                        :preview-src-list="review.images" />
                </div>
                <div class="review-spec" v-if="review.specs">
                    规格：{{ review.specs }}
                </div>
                <div class="review-footer">
                    <span class="helpful" @click="helpful(review.id)">
                        <i class="el-icon-thumb"></i>
                        有用 ({{ review.helpfulCount }})
                    </span>
                </div>
            </div>

            <!-- 分页 -->
            <div class="pagination" v-if="total > 0">
                <el-pagination :current-page="page" :page-size="pageSize" :total="total" layout="prev, pager, next"
                    @current-change="handlePageChange" />
            </div>
        </div>
    </div>
</template>

<script>
// import { getProductReviews, likeReview } from '@/api/modules/product'

export default {
    name: 'ProductReviews',
    props: {
        productId: {
            type: [Number, String],
            required: true
        },
        rating: {
            type: Number,
            default: 0
        },
        reviewCount: {
            type: Number,
            default: 0
        }
    },
    data() {
        return {
            loading: false,
            reviews: [],
            ratingTags: [],
            selectedTag: '全部',
            page: 1,
            pageSize: 10,
            total: 0
        }
    },
    mounted() {
        this.fetchReviews()
        this.fetchRatingTags()
    },
    methods: {
        async fetchReviews() {
            this.loading = true
            try {
                const res = await getProductReviews({
                    productId: this.productId,
                    page: this.page,
                    pageSize: this.pageSize,
                    tag: this.selectedTag !== '全部' ? this.selectedTag : ''
                })
                this.reviews = res.data.list
                this.total = res.data.total
            } catch (error) {
                console.error('获取评价失败:', error)
            } finally {
                this.loading = false
            }
        },
        async fetchRatingTags() {
            try {
                const res = await getRatingTags(this.productId)
                this.ratingTags = res.data
            } catch (error) {
                console.error('获取评价标签失败:', error)
            }
        },
        filterByTag(tag) {
            this.selectedTag = tag
            this.page = 1
            this.fetchReviews()
        },
        handlePageChange(page) {
            this.page = page
            this.fetchReviews()
        },
        async helpful(reviewId) {
            try {
                await likeReview(reviewId)
                this.$message.success('感谢您的反馈')
                this.fetchReviews()
            } catch (error) {
                this.$message.error('操作失败')
            }
        }
    }
}
</script>

<style lang="scss" scoped>
.product-reviews {
    .reviews-summary {
        padding: 20px;
        background: #fafafa;
        margin-bottom: 20px;

        .rating-summary {
            display: flex;
            align-items: center;
            gap: 20px;
            margin-bottom: 15px;

            .rating-score {
                .score {
                    font-size: 36px;
                    font-weight: bold;
                    color: #ff9800;
                    margin-right: 10px;
                }
            }
        }

        .rating-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;

            .tag {
                padding: 5px 12px;
                background: #fff;
                border: 1px solid #ddd;
                border-radius: 20px;
                cursor: pointer;
                font-size: 12px;

                &:hover,
                &.active {
                    border-color: #e4393c;
                    color: #e4393c;
                }
            }
        }
    }

    .reviews-list {
        .review-item {
            padding: 20px;
            border-bottom: 1px solid #f0f0f0;

            .review-header {
                display: flex;
                justify-content: space-between;
                margin-bottom: 15px;

                .user-info {
                    display: flex;
                    align-items: center;
                    gap: 10px;

                    .username {
                        color: #666;
                    }
                }

                .review-rating {
                    display: flex;
                    align-items: center;
                    gap: 10px;

                    .review-time {
                        color: #999;
                        font-size: 12px;
                    }
                }
            }

            .review-content {
                color: #333;
                line-height: 1.6;
                margin-bottom: 10px;
            }

            .review-images {
                display: flex;
                gap: 10px;
                margin-bottom: 10px;

                ::v-deep .el-image {
                    width: 80px;
                    height: 80px;
                    border-radius: 4px;
                }
            }

            .review-spec {
                color: #999;
                font-size: 12px;
                margin-bottom: 10px;
            }

            .review-footer {
                .helpful {
                    color: #999;
                    cursor: pointer;
                    font-size: 12px;

                    &:hover {
                        color: #e4393c;
                    }
                }
            }
        }
    }

    .pagination {
        text-align: center;
        padding: 20px;
    }
}
</style>