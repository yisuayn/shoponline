<template>
    <div>
        <CategoryNav />
        <!-- 主体内容 -->
        <div class="main">
            <div class="maincontainer">
                <!-- 左侧分类菜单 -->
                <div class="sidebar">
                    <CategoryMenu />
                </div>

                <!-- 轮播图区域 -->
                <div class="banner">
                    <Carousel />
                </div>

                <!-- 右侧资讯 -->
                <div class="news">
                    <NewsList :news="newsList" />
                </div>
            </div>
            <div class="recommend">
                <Recommend />
            </div>
            <div class="like">
                <Like />
            </div>
            <div class="rank">
                <Rank />
            </div>
        </div>
    </div>
</template>
<script>
import CategoryNav from '@/components/common/categorunav/index.vue';
import CategoryMenu from '@/components/homemodule/CategoryMenu.vue';
import Carousel from '@/components/homemodule/Carousel.vue';
import NewsList from '@/components/homemodule/NewsList.vue';
import Recommend from '@/components/homemodule/recommend';
import Like from '@/components/homemodule/like';
import Rank from '@/components/homemodule/rank';
import "./index.scss"
import { mapState } from 'vuex';
export default {
    name: "Home",
    components: {
        CategoryNav,
        CategoryMenu,
        Carousel,
        NewsList,
        Recommend,
        Like,
        Rank,
    },
    data() {
        return {
        }
    },
    async created() {
    },
    methods: {
    },
    mounted() {
        this.$store.dispatch('getNewsInfo');
    },
    computed:{
        ...mapState({
            newsList: (state) => {
                return state.home.NewsInfo;
            }
        })
    }
}
</script>