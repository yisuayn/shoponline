<!-- components/common/Header/SearchBar.vue -->
<template>
    <div class="search-bar">
        <div class="search-input">
            <input type="text" v-model="keyword" placeholder="搜索商品" @keyup.enter="handleSearch" />
            <button @click="handleSearch">搜索</button>
        </div>
        <!-- <div class="hot-words">
            <a v-for="item in hotWords" :key="item.id" :class="{ red: item.hot }" @click="searchByKeyword(item.name)">
                {{ item.name }}
            </a>
        </div> -->
    </div>
</template>

<script>
import "./index.scss"
export default {
    name: 'SearchBar',
    data() {
        return {
            keyword: '',
            // hotWords: [
            //     { id: 1, name: '手机', hot: false },
            //     { id: 2, name: '电脑', hot: false },
            //     { id: 3, name: '女装', hot: true },
            //     { id: 4, name: '图书', hot: false }
            // ]
        }
    },
    methods: {
        handleSearch() {
            if (this.keyword.trim()) {
                // 跳转到搜索页，通过路由传参
                if (this.$route.query) {
                    // let locationquery = this.$route.query;
                    this.$router.push({
                        name: 'Search',
                        params: { k: this.keyword || undefined },
                        query: {}
                    })
                }
                const { params, query } = this.$route;
                // 获取路由参数

                // 构建搜索参数
                const searchParams = {
                    keyword: this.keyword,
                    // 从路由获取业务参数
                    queryname: query.categoryname,
                    // 搜索配置
                    page: 1,
                    pageSize: 20,
                    sortBy: 'soldCount',
                    sortOrder: 'DESC'
                };
                this.$store.dispatch('getSearchList', searchParams);
            } else {
                this.$elementMessage(
                    {
                        message: '请输入有限的搜索词',
                        type: 'warning'
                    }
                );
                return;
            }
        },
        // searchByKeyword(keyword) {
        //     this.keyword = keyword
        //     this.handleSearch()
        // }
    }
}
</script>