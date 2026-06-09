<template>
    <div class="jd-recommend-module">
        <!-- 头部区域：今日推荐标题 + 更多入口 -->
        <div class="recommend-header">
            <div class="title-area">
                <div class="main-title">
                    <span class="red-bar"></span>
                    今日推荐
                    <span class="hot-dot"></span>
                </div>
                <span class="sub-tag">基于浏览 · 为你精选</span>
            </div>
            <div class="more-link" @click="handleMoreClick">
                查看更多 <i class="el-icon-arrow-right"></i>
            </div>
        </div>

        <!-- 商品网格：使用el-row + el-col 实现响应式布局（模仿京东4列） -->
        <div class="product-grid">
            <el-row :gutter="1" class="grid-row">
                <el-col :xs="24" :sm="12" :md="8" :lg="6" :xl="6" v-for="item in recommendList" :key="item.id"
                    class="product-col">
                    <div class="product-card" @click="handleProductClick(item)">
                        <!-- 标签组：京东自营/热卖等 -->
                        <div class="badge-group">
                            <span v-for="(tag, idx) in item.badges" :key="idx" :class="['badge', tag.type]">
                                {{ tag.text }}
                            </span>
                        </div>
                        <!-- 商品图片区域 -->
                        <div class="product-img">
                            <img :src="item.image" :alt="item.title" lazy="loaded" @error="handleImageError(item)" />
                        </div>
                        <!-- 商品标题 -->
                        <div class="product-title">{{ item.title }}</div>
                        <!-- 价格区域 -->
                        <div class="price-wrapper">
                            <span class="current-price">
                                <small>¥</small>{{ formatPrice(item.currentPrice) }}
                            </span>
                            <span v-if="item.oldPrice" class="old-price">¥{{ formatPrice(item.oldPrice) }}</span>
                        </div>
                        <!-- 评价/销量信息 -->
                        <div class="comment-info">
                            <span class="star-group">
                                <i class="el-icon-star-on" v-for="s in 5" :key="s"
                                    style="color:#ff9900; font-size:12px;"></i>
                            </span>
                            <span class="comment-count">{{ item.commentCount }}+评价</span>
                            <span v-if="item.hotRate" class="hot-rate">🔥 {{ item.hotRate }}%好评</span>
                        </div>
                    </div>
                </el-col>
            </el-row>
        </div>

        <!-- 加载更多骨架（可选，如果需要翻页可增加，此处增加一个查看更多按钮的底部提示） -->
        <div v-if="hasMore" class="load-more-wrap" @click="loadMore">
            <el-button type="text" class="load-more-btn">加载更多推荐 <i class="el-icon-download"></i></el-button>
        </div>
    </div>
</template>

<script>
export default {
    name: 'JdTodayRecommend',
    data() {
        return {
            // 推荐商品列表数据（模仿京东数据格式）
            recommendList: [
                {
                    id: 1001,
                    title: 'Redmi Note 13 Pro 5G 第二代骁龙 7s 2亿像素 120W快充 8+256GB 子夜黑',
                    image: 'https://picsum.photos/id/0/300/300?grayscale',
                    currentPrice: 1899,
                    oldPrice: 2399,
                    commentCount: '4.2万',
                    hotRate: 96,
                    badges: [
                        { text: '京东自营', type: 'primary' },
                        { text: '热卖4.2万件', type: 'gray' }
                    ]
                },
                {
                    id: 1002,
                    title: '华为MateBook D14 SE 12代酷睿i5 16G 512G 锐炬显卡 全面屏轻薄本',
                    image: 'https://picsum.photos/id/20/300/300',
                    currentPrice: 3999,
                    oldPrice: 4999,
                    commentCount: '1.2万',
                    hotRate: 97,
                    badges: [
                        { text: '京东百亿补贴', type: 'primary' },
                        { text: '限时直降', type: 'gray' }
                    ]
                },
                {
                    id: 1003,
                    title: '索尼（SONY）WH-1000XM5 无线智能降噪耳机 30小时续航 高清通话 铂金银',
                    image: 'https://picsum.photos/id/1/300/300',
                    currentPrice: 1999,
                    oldPrice: 2999,
                    commentCount: '3.8k',
                    hotRate: 94,
                    badges: [
                        { text: '新品上市', type: 'primary' },
                        { text: '赠运费险', type: 'gray' }
                    ]
                },
                {
                    id: 1004,
                    title: '九阳（Joyoung）空气炸锅 5.5L大容量 蒸汽嫩炸 不用翻面 智能液晶屏 KL55-V515',
                    image: 'https://picsum.photos/id/21/300/300',
                    currentPrice: 399,
                    oldPrice: 699,
                    commentCount: '12万',
                    hotRate: 98,
                    badges: [
                        { text: '今日闪购', type: 'danger' },
                        { text: '每满300减40', type: 'gray' }
                    ]
                },
                {
                    id: 1005,
                    title: '鸿星尔克 男士圆领卫衣 秋季新款宽松潮流运动上衣 纯棉加绒加厚',
                    image: 'https://picsum.photos/id/26/300/300',
                    currentPrice: 129,
                    oldPrice: 259,
                    commentCount: '6700',
                    hotRate: 95,
                    badges: [
                        { text: '京东服饰', type: 'primary' },
                        { text: '满299减20', type: 'gray' }
                    ]
                },
                {
                    id: 1006,
                    title: 'SK-II 神仙水精华液 面部护肤套装 保湿紧致 230ml 礼盒装',
                    image: 'https://picsum.photos/id/29/300/300',
                    currentPrice: 1590,
                    oldPrice: 2150,
                    commentCount: '2.1万',
                    hotRate: 92,
                    badges: [
                        { text: '美妆大牌', type: 'primary' },
                        { text: '官方授权', type: 'gray' }
                    ]
                },
                {
                    id: 1007,
                    title: '耐克（NIKE）男子跑步鞋 AIR ZOOM PEGASUS 40 缓震回弹 防滑耐磨',
                    image: 'https://picsum.photos/id/96/300/300',
                    currentPrice: 749,
                    oldPrice: 999,
                    commentCount: '5k',
                    hotRate: 96,
                    badges: [
                        { text: '京东运动', type: 'primary' },
                        { text: '白条免息', type: 'gray' }
                    ]
                },
                {
                    id: 1008,
                    title: 'Apple Watch Series 9 智能手表GPS款 41毫米 星光色铝金属表壳 运动型表带',
                    image: 'https://picsum.photos/id/58/300/300',
                    currentPrice: 2999,
                    oldPrice: 3499,
                    commentCount: '9800',
                    hotRate: 99,
                    badges: [
                        { text: '数码推荐', type: 'primary' },
                        { text: '质保3年', type: 'gray' }
                    ]
                }
            ],
            hasMore: false,   // 模拟是否有更多商品（可根据实际情况控制）
            pageNum: 1,
            pageSize: 8
        };
    },
    methods: {
        // 格式化价格（保留整数）
        formatPrice(price) {
            if (!price && price !== 0) return '0';
            return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        },
        // 处理图片加载失败
        handleImageError(item) {
            item.image = 'https://picsum.photos/id/13/300/300'; // 兜底图
        },
        // 商品点击事件：跳转详情（模拟京东跳转，实际开发改为路由跳转）
        handleProductClick(item) {
            // 使用 element-ui 消息提示 模拟跳转行为
            this.$elementMessage({
                message: `即将前往「${item.title.substring(0, 30)}」详情页`,
                type: 'info',
                duration: 1500
            });
            // 实际开发: this.$router.push({ path: '/product', query: { id: item.id } })
            console.log('点击商品:', item.id, item.title);
        },
        // 查看更多按钮点击（模拟加载更多推荐）
        handleMoreClick() {
            this.$elementMessage({
                message: '更多精选好物正在路上～ 敬请期待',
                type: 'success',
                duration: 1800
            });
            // 可在此处调用查看更多接口
        },
        // 加载更多（如果后续有分页）
        loadMore() {
            this.$message.info('暂未开放更多数据，今日推荐就是这些啦~');
        }
    }
};
</script>

<style scoped lang="scss">
/* 模仿京东今日推荐模块样式，完全基于Vue + element-ui，无依赖其他 */
.jd-recommend-module {
    max-width: 1300px;
    margin: 20px auto;
    background-color: #fff;
    border-radius: 16px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.05);
    overflow: hidden;
    transition: all 0.2s;
}

/* 头部样式 */
.recommend-header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    padding: 20px 24px 12px 24px;
    border-bottom: 1px solid #f0f0f0;
    flex-wrap: wrap;

    .title-area {
        display: flex;
        align-items: baseline;
        gap: 12px;

        .main-title {
            font-size: 26px;
            font-weight: 600;
            color: #232323;
            display: flex;
            align-items: center;
            gap: 8px;

            .red-bar {
                display: inline-block;
                width: 5px;
                height: 20px;
                background-color: #f2270c;
                border-radius: 4px;
            }

            .hot-dot {
                width: 8px;
                height: 8px;
                background-color: #f2270c;
                border-radius: 50%;
                display: inline-block;
                margin-left: 4px;
            }
        }

        .sub-tag {
            font-size: 14px;
            color: #999;
            background: #f7f7f7;
            padding: 2px 10px;
            border-radius: 20px;
            font-weight: normal;
        }
    }

    .more-link {
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: 14px;
        color: #666;
        cursor: pointer;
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

/* 商品网格布局 */
.product-grid {
    padding: 0 0 12px 0;

    .grid-row {
        margin: 0 !important;
    }

    .product-col {
        margin-bottom: 1px;
        background-color: #f0f0f0; // 间隙色
        padding: 0 !important;
    }

    .product-card {
        background: #fff;
        padding: 20px 16px 24px;
        transition: all 0.25s ease;
        cursor: pointer;
        position: relative;
        height: 100%;
        display: flex;
        flex-direction: column;

        &:hover {
            z-index: 2;
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
            transform: translateY(-3px);
        }

        .badge-group {
            display: flex;
            gap: 8px;
            margin-bottom: 12px;
            flex-wrap: wrap;

            .badge {
                font-size: 11px;
                padding: 2px 8px;
                border-radius: 12px;
                font-weight: 500;
                display: inline-block;

                &.primary {
                    background: #fff3f0;
                    color: #f2270c;
                }

                &.danger {
                    background: #feede8;
                    color: #e4393c;
                }

                &.gray {
                    background: #f5f5f5;
                    color: #888;
                }
            }
        }

        .product-img {
            width: 100%;
            aspect-ratio: 1 / 1;
            background-color: #f8f8f8;
            border-radius: 12px;
            overflow: hidden;
            margin-bottom: 16px;

            img {
                width: 100%;
                height: 100%;
                object-fit: cover;
                transition: transform 0.3s ease;
            }

            &:hover img {
                transform: scale(1.02);
            }
        }

        .product-title {
            font-size: 14px;
            font-weight: 400;
            line-height: 1.45;
            color: #333;
            margin-bottom: 12px;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
            min-height: 40px;
        }

        .price-wrapper {
            display: flex;
            align-items: baseline;
            gap: 8px;
            margin-bottom: 12px;
            flex-wrap: wrap;

            .current-price {
                font-size: 20px;
                font-weight: 600;
                color: #f2270c;

                small {
                    font-size: 14px;
                    font-weight: 500;
                }
            }

            .old-price {
                font-size: 13px;
                color: #aaa;
                text-decoration: line-through;
            }
        }

        .comment-info {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 12px;
            color: #b0b0b0;
            flex-wrap: wrap;

            .star-group {
                display: inline-flex;
                gap: 2px;
            }

            .comment-count {
                color: #999;
            }

            .hot-rate {
                color: #f58a2e;
            }
        }
    }
}

/* 加载更多 */
.load-more-wrap {
    text-align: center;
    padding: 16px 0 24px;
    border-top: 1px solid #f0f0f0;

    .load-more-btn {
        font-size: 14px;
        color: #f2270c;
        background: #fff;
        padding: 8px 24px;
        border-radius: 24px;

        &:hover {
            background-color: #fff5f2;
        }
    }
}

/* 响应式适配 */
@media (max-width: 768px) {
    .recommend-header {
        padding: 16px 16px 8px 16px;

        .main-title {
            font-size: 22px;
        }
    }

    .product-card {
        padding: 14px 12px 18px;
    }

    .current-price {
        font-size: 18px;
    }
}

@media (max-width: 540px) {
    .recommend-header {
        flex-direction: column;
        gap: 10px;
        align-items: flex-start;
    }

    .more-link {
        align-self: flex-end;
    }
}
</style>