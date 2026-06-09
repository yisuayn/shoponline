<!-- views/Home/components/NewsList/index.vue -->
<template>
    <div class="news-list">
        <div class="news-header">
            <span class="title">呈阅快报</span>
            <a href="/news" class="more">更多 &gt;</a>
        </div>

        <div class="news-tabs">
            <span v-for="tab in tabs" :key="tab.id" :class="{ active: activeTab === tab.id }"
                @click="switchTab(tab.id)">
                {{ tab.name }}
            </span>
        </div>

        <ul class="news-items">
            <li v-for="news in currentNews" :key="news.id">
                <a :href="news.link" class="news-link">
                    <span class="news-tag" :class="news.tagType">{{ news.tag }}</span>
                    <span class="news-title">{{ news.title }}</span>
                    <span class="news-time">{{ formatTime(news.createTime) }}</span>
                </a>
            </li>
        </ul>

        <!-- 广告位 -->
        <div class="news-ad" v-if="adImage">
            <a :href="adLink">
                <img :src="adImage" alt="广告" />
            </a>
        </div>
    </div>
</template>

<script>
import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import 'dayjs/locale/zh-cn'

dayjs.extend(relativeTime)
dayjs.locale('zh-cn')

export default {
    name: 'NewsList',
    props: {
        news: {
            type: Array,
            required: true
        },
        adImage: {
            type: String,
            default: ''
        },
        adLink: {
            type: String,
            default: ''
        }
    },
    data() {
        return {
            activeTab: 'hot',
            tabs: [
                { id: 'hot', name: '热门' },
                { id: 'notice', name: '公告' },
                { id: 'promotion', name: '优惠' }
            ],
        }
    },
    computed: {
        currentNews() {
            return this.news.filter(item => item.type === this.activeTab).slice(0, 7)
        }
    },
    methods: {
        switchTab(tabId) {
            this.activeTab = tabId
            // this.$emit('tab-change', tabId)
            // console.log(tabId);

        },

        formatTime(time) {
            const now = Date.now()
            const diff = now - new Date(time).getTime()

            // 1小时内显示相对时间
            if (diff < 3600000) {
                return dayjs(time).fromNow()
            }
            // 超过1小时显示具体时间
            return dayjs(time).format('MM-DD HH:mm')
        }
    }
}
</script>

<style lang="scss" scoped>
.news-list {
    background: #fff;
    padding: 15px;
    border: 1px solid #eee;

    .news-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 15px;
        padding-bottom: 10px;
        border-bottom: 1px solid #eee;

        .title {
            font-size: 18px;
            font-weight: bold;
            color: #333;
            padding-right: 40px;
        }

        .more {
            font-size: 12px;
            color: #999;

            &:hover {
                color: #e4393c;
            }
        }
    }

    .news-tabs {
        display: flex;
        gap: 15px;
        margin-bottom: 15px;
        padding-bottom: 10px;
        border-bottom: 1px solid #f0f0f0;
        justify-content: space-evenly;

        span {
            cursor: pointer;
            font-size: 14px;
            color: #666;
            transition: all 0.3s;

            &:hover,
            &.active {
                color: #e4393c;
            }

            &.active {
                font-weight: bold;
                position: relative;

                &::after {
                    content: '';
                    position: absolute;
                    bottom: -11px;
                    left: 0;
                    right: 0;
                    height: 2px;
                    background: #e4393c;
                }
            }
        }
    }

    .news-items {
        margin: 0;
        padding: 0;
        list-style: none;

        li {
            margin-bottom: 12px;

            .news-link {
                display: flex;
                align-items: center;
                text-decoration: none;
                font-size: 12px;

                &:hover .news-title {
                    color: #e4393c;
                }
            }

            .news-tag {
                padding: 1px 4px;
                margin-right: 8px;
                font-size: 10px;
                border-radius: 2px;

                &.hot {
                    background: #e4393c;
                    color: #fff;
                }

                &.notice {
                    background: #ff9800;
                    color: #fff;
                }

                &.promotion {
                    background: #4caf50;
                    color: #fff;
                }
            }

            .news-title {
                flex: 1;
                color: #666;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
                text-align: justify;
            }

            .news-time {
                color: #999;
                margin-left: 10px;
            }
        }
    }

    .news-ad {
        margin-top: 15px;

        img {
            width: 100%;
            height: auto;
        }
    }
}
</style>