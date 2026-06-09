<template>
    <div class="layout">
        <!-- 顶部导航 -->
        <AppHeader />
        <!-- 主体内容 -->
        <div class="main">
            <div class="container">
                <router-view></router-view>
            </div>
            <!-- 楼层区域 - 可扩展 -->
            <!-- <Floor v-for="floor in floors" :key="floor.id" :floor-data="floor" /> -->
        </div>
        <!-- 底部 -->
        <AppFooter />
    </div>
</template>
<script>
import AppHeader from '@/components/common/header';
import AppFooter from '@/components/common/footer';
export default {
    name: 'Layout',
    components: {
        AppHeader,
        AppFooter,
    },
    mounted() {
        this.$store.dispatch('getCategoryList');
    }
}

</script>