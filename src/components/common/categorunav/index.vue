<!-- components/common/Header/CategoryNav.vue -->
<template>
    <div class="category-nav">
        <div class="container">
            <div class="all-categories">
                <span>全部商品分类</span>
                <i class="el-icon-arrow-down"></i>
            </div>

            <div class="nav-items">
                <a v-for="item in navItems" :key="item.id" @click="goToCategory(item)">
                    {{ item.name }}
                </a>
            </div>
        </div>
    </div>
</template>

<script>
import "./index.scss"
export default {
    name: 'CategoryNav',
    data() {
        return {
            navItems: [
                { id: 1, name: '服装城', path: '/category/clothing' },
                { id: 2, name: '美妆馆', path: '/category/beauty' },
                { id: 3, name: '晟玥超市', path: '/category/supermarket' },
                { id: 4, name: '全球购', path: '/category/global' },
                { id: 5, name: '闪购', path: '/flash-sale' },
                { id: 6, name: '团购', path: '/group-buy' },
                { id: 7, name: '有趣', path: '/fun' },
                { id: 8, name: '秒杀', path: '/seckill' }
            ]
        }
    },
    methods: {
        goToCategory(item) {
            this.$router.push(item.path)
        }
    }
}
</script>