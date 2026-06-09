<template>
    <div class="like-module">
        <div class="module-header">
            <div class="header-left">
                <span class="header-icon">❤️</span>
                <span class="header-title">猜你喜欢</span>
                <span class="header-sub">基于你的浏览记录推荐</span>
            </div>
            <div class="header-right" @click="handleRefresh">
                <i class="el-icon-refresh-right"></i>
                <span>换一批</span>
            </div>
        </div>

        <div class="like-grid">
            <el-row :gutter="16">
                <el-col v-for="item in displayList" :key="item.id" :xs="12" :sm="8" :md="6" :lg="6" :xl="4"
                    class="like-col">
                    <div class="like-card" @click="handleCardClick(item)">
                        <div class="like-img">
                            <img :src="item.image" :alt="item.title" lazy="loaded" @error="handleImageError(item)" />
                            <span v-if="item.matchRate" class="match-badge">{{ item.matchRate }}%匹配</span>
                        </div>
                        <div class="like-info">
                            <div class="like-title">{{ item.title }}</div>
                            <div class="like-price">
                                <span class="current-price">¥{{ formatPrice(item.currentPrice) }}</span>
                                <span v-if="item.oldPrice" class="old-price">¥{{ formatPrice(item.oldPrice) }}</span>
                            </div>
                            <div class="like-sold">已售 {{ item.soldCount }}+件</div>
                        </div>
                    </div>
                </el-col>
            </el-row>
        </div>

        <!-- 加载更多 -->
        <div v-if="hasMore" class="load-more" @click="loadMore">
            <el-button type="text" class="load-more-btn">
                加载更多 <i class="el-icon-arrow-down"></i>
            </el-button>
        </div>
    </div>
</template>

<script>
export default {
    name: 'LikeRecommend',
    props: {
        // 外部传入数据，支持动态数据源
        dataSource: {
            type: Array,
            default: null
        },
        // 是否还有更多数据
        hasMore: {
            type: Boolean,
            default: false
        }
    },
    data() {
        return {
            // 默认猜你喜欢数据
            defaultLikeList: [
                {
                    id: 2001,
                    title: '小米13 Ultra 徕卡光学全焦段四摄 2K超色准屏 第二代骁龙8',
                    image: 'https://picsum.photos/id/0/300/300',
                    currentPrice: 5999,
                    oldPrice: 6999,
                    soldCount: '2.3万',
                    matchRate: 92
                },
                {
                    id: 2002,
                    title: '罗技（Logitech）MX Master 3S 无线鼠标 极速滚轮 人体工学',
                    image: 'https://picsum.photos/id/1/300/300',
                    currentPrice: 499,
                    oldPrice: 699,
                    soldCount: '1.2万',
                    matchRate: 88
                },
                {
                    id: 2003,
                    title: '雅诗兰黛小棕瓶精华液 50ml 第七代 修护抗老 补水保湿',
                    image: 'https://picsum.photos/id/29/300/300',
                    currentPrice: 680,
                    oldPrice: 1080,
                    soldCount: '3.5万',
                    matchRate: 95
                },
                {
                    id: 2004,
                    title: '联想小新Pro16 2024 锐龙R7 32G 1T 2.5K高刷屏 轻薄本',
                    image: 'https://picsum.photos/id/20/300/300',
                    currentPrice: 5499,
                    oldPrice: 6299,
                    soldCount: '8900',
                    matchRate: 90
                },
                {
                    id: 2005,
                    title: '美的（Midea）无风感空调 大1.5匹 新一级能效 智能变频',
                    image: 'https://picsum.photos/id/21/300/300',
                    currentPrice: 3299,
                    oldPrice: 4299,
                    soldCount: '4.1万',
                    matchRate: 93
                },
                {
                    id: 2006,
                    title: 'Adidas UltraBoost 22 轻量缓震跑鞋 男女同款',
                    image: 'https://picsum.photos/id/96/300/300',
                    currentPrice: 899,
                    oldPrice: 1499,
                    soldCount: '6700',
                    matchRate: 86
                }
            ],
            internalList: []
        };
    },
    computed: {
        displayList() {
            return this.dataSource || this.internalList;
        }
    },
    mounted() {
        if (!this.dataSource) {
            this.internalList = [...this.defaultLikeList];
        }
    },
    methods: {
        formatPrice(price) {
            if (typeof price === 'number') {
                return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
            }
            return price;
        },
        handleImageError(item) {
            item.image = 'https://picsum.photos/id/13/300/300';
        },
        // 换一批
        handleRefresh() {
            // 模拟轮换：将前三个移到后面
            const currentList = this.displayList;
            const firstThree = currentList.slice(0, 3);
            const rest = currentList.slice(3);
            const newList = [...rest, ...firstThree];

            if (this.dataSource) {
                this.$emit('refresh', newList);
            } else {
                this.internalList = newList;
            }

            this.$emit('refresh-click');
            this.$elementMessage({
                message: '已为你换一批推荐商品',
                type: 'success',
                duration: 1500
            });
        },
        // 卡片点击
        handleCardClick(item) {
            this.$emit('card-click', item);
            this.$elementMessage({
                message: `前往「${item.title.substring(0, 30)}」详情页`,
                type: 'info',
                duration: 1500
            });
        },
        // 加载更多
        loadMore() {
            this.$emit('load-more');
        }
    }
};
</script>

<style scoped lang="scss">
.like-module {
    max-width: 1300px;
    margin: auto;
    background: #fff;
    border-radius: 16px;
    padding: 0 20px 20px 20px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.05);

    .module-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 16px 0 16px 0;
        flex-wrap: wrap;
        gap: 12px;

        .header-left {
            display: flex;
            align-items: baseline;
            gap: 10px;

            .header-icon {
                font-size: 24px;
            }

            .header-title {
                font-size: 22px;
                font-weight: 600;
                color: #232323;
            }

            .header-sub {
                font-size: 13px;
                color: #999;
                background: #f5f5f5;
                padding: 2px 10px;
                border-radius: 20px;
            }
        }

        .header-right {
            display: flex;
            align-items: center;
            gap: 8px;
            cursor: pointer;
            color: #666;
            font-size: 14px;
            transition: color 0.2s;

            &:hover {
                color: #f2270c;
            }

            i {
                font-size: 16px;
            }
        }
    }

    .like-grid {
        margin-top: 8px;

        .like-col {
            margin-bottom: 16px;
        }

        .like-card {
            background: #fff;
            border-radius: 12px;
            overflow: hidden;
            transition: all 0.25s;
            cursor: pointer;
            border: 1px solid #f0f0f0;

            &:hover {
                transform: translateY(-4px);
                box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
                border-color: #fff;
            }

            .like-img {
                position: relative;
                width: 100%;
                aspect-ratio: 1 / 1;
                overflow: hidden;
                background: #f8f8f8;

                img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    transition: transform 0.3s;
                }

                &:hover img {
                    transform: scale(1.05);
                }

                .match-badge {
                    position: absolute;
                    bottom: 8px;
                    left: 8px;
                    background: rgba(242, 39, 12, 0.9);
                    color: #fff;
                    font-size: 11px;
                    padding: 2px 8px;
                    border-radius: 12px;
                    font-weight: 500;
                }
            }

            .like-info {
                padding: 12px;

                .like-title {
                    font-size: 13px;
                    font-weight: 500;
                    color: #333;
                    line-height: 1.4;
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                    min-height: 38px;
                    margin-bottom: 8px;
                }

                .like-price {
                    display: flex;
                    align-items: baseline;
                    gap: 8px;
                    margin-bottom: 6px;

                    .current-price {
                        font-size: 18px;
                        font-weight: 600;
                        color: #f2270c;
                    }

                    .old-price {
                        font-size: 12px;
                        color: #aaa;
                        text-decoration: line-through;
                    }
                }

                .like-sold {
                    font-size: 11px;
                    color: #999;
                }
            }
        }
    }

    .load-more {
        text-align: center;
        padding: 16px 0 8px;

        .load-more-btn {
            font-size: 14px;
            color: #f2270c;

            &:hover {
                background: #fff5f2;
            }
        }
    }

    @media (max-width: 768px) {
        .module-header .header-left .header-title {
            font-size: 18px;
        }
    }
}
</style>