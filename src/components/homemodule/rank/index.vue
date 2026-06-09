<template>
    <div class="rank-module">
        <div class="module-header">
            <div class="header-left">
                <span class="header-icon">🏆</span>
                <span class="header-title">优质排名</span>
                <span class="header-sub">综合热度 · 口碑甄选</span>
            </div>
            <div class="header-right">
                <el-radio-group v-model="currentRankType" size="small" @change="handleRankTypeChange">
                    <el-radio-button label="hot">热销榜</el-radio-button>
                    <el-radio-button label="comment">好评榜</el-radio-button>
                    <el-radio-button label="new">新品榜</el-radio-button>
                </el-radio-group>
            </div>
        </div>

        <div class="rank-list" v-loading="loading">
            <div v-for="(item, index) in displayList" :key="item.id" class="rank-item"
                @click="handleItemClick(item, index)">
                <div class="rank-num" :class="getRankClass(index)">
                    {{ index + 1 }}
                </div>
                <div class="rank-img">
                    <img :src="item.image" :alt="item.title" @error="handleImageError(item)" />
                </div>
                <div class="rank-info">
                    <div class="rank-title">{{ item.title }}</div>
                    <div class="rank-meta">
                        <span class="rank-price">¥{{ formatPrice(item.currentPrice) }}</span>
                        <span class="rank-sold">月销 {{ item.soldCount }}+</span>
                    </div>
                </div>
                <div class="rank-stat">
                    <div class="stat-value" v-if="currentRankType === 'hot'">
                        <i class="el-icon-s-data"></i> {{ formatHotValue(item.hotValue) }}
                    </div>
                    <div class="stat-value" v-else-if="currentRankType === 'comment'">
                        <i class="el-icon-star-on"></i> {{ item.commentRate }}%
                    </div>
                    <div class="stat-value" v-else>
                        <i class="el-icon-time"></i> {{ item.launchDate }}
                    </div>
                    <div class="stat-label">
                        {{ rankTypeLabel }}
                    </div>
                </div>
                <div class="rank-btn">
                    <el-button type="danger" size="small" plain>去看看</el-button>
                </div>
            </div>
        </div>

        <!-- 查看更多入口 -->
        <div v-if="showMoreLink" class="rank-more" @click="handleViewMore">
            <span>查看完整榜单 <i class="el-icon-arrow-right"></i></span>
        </div>
    </div>
</template>

<script>
export default {
    name: 'QualityRank',
    props: {
        // 外部传入排名数据（按类型分别传入）
        rankData: {
            type: Object,
            default: null,
            validator: (val) => {
                return !val || (val.hot && val.comment && val.new);
            }
        },
        // 是否显示查看更多
        showMoreLink: {
            type: Boolean,
            default: true
        },
        // 默认显示的榜单类型
        defaultType: {
            type: String,
            default: 'hot',
            validator: (val) => ['hot', 'comment', 'new'].includes(val)
        }
    },
    data() {
        return {
            currentRankType: this.defaultType,
            loading: false,
            // 默认排名数据
            defaultRankData: {
                hot: [
                    { id: 3001, title: 'iPhone 15 Pro Max 256GB 原色钛金属', image: 'https://picsum.photos/id/0/300/300', currentPrice: 9999, soldCount: 8.5, hotValue: 98500, commentRate: 96, launchDate: '15天' },
                    { id: 3002, title: '华为FreeBuds Pro 3 智慧动态降噪 星闪连接', image: 'https://picsum.photos/id/1/300/300', currentPrice: 1499, soldCount: 6.2, hotValue: 87200, commentRate: 98, launchDate: '22天' },
                    { id: 3003, title: '小米智能门锁2 指纹识别 安全芯片 防盗C级锁芯', image: 'https://picsum.photos/id/21/300/300', currentPrice: 1099, soldCount: 9.1, hotValue: 93800, commentRate: 94, launchDate: '8天' },
                    { id: 3004, title: '科沃斯扫地机器人T30 Pro 全域扫拖 自动集尘', image: 'https://picsum.photos/id/26/300/300', currentPrice: 3999, soldCount: 4.8, hotValue: 78900, commentRate: 92, launchDate: '30天' },
                    { id: 3005, title: '海尔501L十字对开门冰箱 一级能效 风冷无霜', image: 'https://picsum.photos/id/58/300/300', currentPrice: 4299, soldCount: 3.9, hotValue: 72400, commentRate: 95, launchDate: '12天' }
                ],
                comment: [
                    { id: 3101, title: 'SK-II 神仙水精华液 230ml 礼盒装', image: 'https://picsum.photos/id/29/300/300', currentPrice: 1590, soldCount: 12.3, hotValue: 89100, commentRate: 99, launchDate: '5天' },
                    { id: 3102, title: '云南白药牙膏 益生菌套装 4支装', image: 'https://picsum.photos/id/96/300/300', currentPrice: 79.9, soldCount: 35.6, hotValue: 75600, commentRate: 98, launchDate: '18天' },
                    { id: 3103, title: '三只松鼠 巨型零食大礼包 30袋装', image: 'https://picsum.photos/id/13/300/300', currentPrice: 168, soldCount: 22.4, hotValue: 82500, commentRate: 97, launchDate: '10天' },
                    { id: 3104, title: 'ThinkBook 14+ 2024 锐龙版 32G 1TB', image: 'https://picsum.photos/id/20/300/300', currentPrice: 6299, soldCount: 3.2, hotValue: 68700, commentRate: 96, launchDate: '25天' },
                    { id: 3105, title: '欧莱雅紫熨斗眼霜 30ml 淡纹紧致', image: 'https://picsum.photos/id/29/300/300', currentPrice: 259, soldCount: 18.7, hotValue: 72300, commentRate: 95, launchDate: '14天' }
                ],
                new: [
                    { id: 3201, title: 'vivo X100 Pro 蔡司APO超级长焦 天玑9300', image: 'https://picsum.photos/id/0/300/300', currentPrice: 4999, soldCount: 2.1, hotValue: 65400, commentRate: 91, launchDate: '2天' },
                    { id: 3202, title: '索尼A7M5 全画幅微单 AI智能对焦', image: 'https://picsum.photos/id/1/300/300', currentPrice: 17999, soldCount: 0.8, hotValue: 58900, commentRate: 93, launchDate: '3天' },
                    { id: 3203, title: '九阳不用手洗破壁机 Y9 热烘除菌', image: 'https://picsum.photos/id/21/300/300', currentPrice: 1299, soldCount: 1.5, hotValue: 52100, commentRate: 90, launchDate: '1天' },
                    { id: 3204, title: '李宁 超轻21 䨻丝科技跑鞋 夏季新款', image: 'https://picsum.photos/id/96/300/300', currentPrice: 599, soldCount: 3.2, hotValue: 59800, commentRate: 94, launchDate: '4天' },
                    { id: 3205, title: '戴森HD16 智能吹风机 气流倍增 护发', image: 'https://picsum.photos/id/58/300/300', currentPrice: 3299, soldCount: 1.9, hotValue: 61200, commentRate: 95, launchDate: '6天' }
                ]
            }
        };
    },
    computed: {
        displayList() {
            const source = this.rankData || this.defaultRankData;
            return source[this.currentRankType] || [];
        },
        rankTypeLabel() {
            const map = {
                hot: '热度指数',
                comment: '好评率',
                new: '上新天数'
            };
            return map[this.currentRankType];
        }
    },
    watch: {
        defaultType(val) {
            this.currentRankType = val;
        }
    },
    methods: {
        formatPrice(price) {
            if (typeof price === 'number') {
                return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
            }
            return price;
        },
        formatHotValue(value) {
            if (value >= 10000) {
                return (value / 10000).toFixed(1) + 'w';
            }
            return value;
        },
        handleImageError(item) {
            item.image = 'https://picsum.photos/id/13/300/300';
        },
        getRankClass(index) {
            if (index === 0) return 'rank-gold';
            if (index === 1) return 'rank-silver';
            if (index === 2) return 'rank-bronze';
            return '';
        },
        handleRankTypeChange(type) {
            this.$emit('rank-type-change', type);
            this.$elementMessage({
                message: `已切换至${type === 'hot' ? '热销榜' : type === 'comment' ? '好评榜' : '新品榜'}`,
                type: 'info',
                duration: 1200
            });
        },
        handleItemClick(item, index) {
            this.$emit('item-click', { item, index, rankType: this.currentRankType });
            this.$elementMessage({
                message: `前往「${item.title.substring(0, 30)}」详情页`,
                type: 'info',
                duration: 1500
            });
        },
        handleViewMore() {
            this.$emit('view-more', this.currentRankType);
            this.$elementMessage({
                message: `查看完整${this.currentRankType === 'hot' ? '热销' : this.currentRankType === 'comment' ? '好评' : '新品'}榜单`,
                type: 'info',
                duration: 1500
            });
        },
        // 刷新当前榜单数据（供父组件调用）
        refreshRank(data) {
            if (data && data[this.currentRankType]) {
                // 外部更新数据
                this.$emit('update:rankData', data);
            } else {
                this.loading = true;
                setTimeout(() => {
                    this.loading = false;
                }, 500);
            }
        }
    }
};
</script>

<style scoped lang="scss">
.rank-module {
    max-width:1300px;
    margin: 30px auto 0;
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
        }
    }

    .rank-list {
        .rank-item {
            display: flex;
            align-items: center;
            gap: 16px;
            padding: 16px 0;
            border-bottom: 1px solid #f5f5f5;
            cursor: pointer;
            transition: all 0.2s;

            &:hover {
                background: #fafafa;
                border-radius: 12px;
                padding-left: 8px;
                padding-right: 8px;
                margin: 0 -8px;
            }

            &:last-child {
                border-bottom: none;
            }

            .rank-num {
                width: 36px;
                text-align: center;
                font-size: 22px;
                font-weight: 700;
                color: #aaa;

                &.rank-gold {
                    color: #ff7a00;
                    font-size: 28px;
                }

                &.rank-silver {
                    color: #8090a0;
                    font-size: 26px;
                }

                &.rank-bronze {
                    color: #cd7a32;
                    font-size: 26px;
                }
            }

            .rank-img {
                width: 70px;
                height: 70px;
                border-radius: 10px;
                overflow: hidden;
                background: #f0f0f0;
                flex-shrink: 0;

                img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }
            }

            .rank-info {
                flex: 2;
                min-width: 0;

                .rank-title {
                    font-size: 14px;
                    font-weight: 500;
                    color: #333;
                    line-height: 1.4;
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                    margin-bottom: 8px;
                }

                .rank-meta {
                    display: flex;
                    align-items: baseline;
                    gap: 12px;
                    flex-wrap: wrap;

                    .rank-price {
                        font-size: 18px;
                        font-weight: 600;
                        color: #f2270c;
                    }

                    .rank-sold {
                        font-size: 12px;
                        color: #999;
                    }
                }
            }

            .rank-stat {
                flex-shrink: 0;
                text-align: center;
                min-width: 80px;

                .stat-value {
                    font-size: 18px;
                    font-weight: 600;
                    color: #333;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 4px;

                    i {
                        font-size: 16px;
                        color: #ff9900;
                    }
                }

                .stat-label {
                    font-size: 11px;
                    color: #aaa;
                    margin-top: 4px;
                }
            }

            .rank-btn {
                flex-shrink: 0;

                .el-button {
                    border-radius: 20px;
                }
            }
        }
    }

    .rank-more {
        text-align: center;
        padding-top: 16px;
        margin-top: 8px;
        border-top: 1px solid #f0f0f0;
        cursor: pointer;

        span {
            font-size: 14px;
            color: #666;
            transition: color 0.2s;

            &:hover {
                color: #f2270c;
            }

            i {
                transition: transform 0.2s;
            }

            &:hover i {
                transform: translateX(3px);
            }
        }
    }

    @media (max-width: 768px) {
        .module-header .header-left .header-title {
            font-size: 18px;
        }

        .rank-list .rank-item {
            flex-wrap: wrap;
            gap: 12px;

            .rank-stat {
                margin-left: 52px;
                text-align: left;
                flex: 1;
            }

            .rank-btn {
                margin-left: auto;
            }
        }
    }
}
</style>