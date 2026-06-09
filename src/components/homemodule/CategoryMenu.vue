<template>
    <div class="category-menu" @click="gosearch">
        <ul class="menu-list" ref="menuList">
            <li v-for="(c1, index) in categorylist" :key="c1.id" class="menu-item">
                <div class="item-title" @mouseenter="changeindex(index)" @mouseleave="leaveindex"
                    :class="{ menu: currentindex == index }">
                    <i :class="c1.icon"></i>
                    <a :data-categoryname="c1.name" :data-category1id="c1.id">{{ c1.name }}</a>
                    <i class="el-icon-arrow-down"></i>
                </div>
            </li>
        </ul>
        <!-- 二三级菜单面板 - 固定位置，不跟随移动 -->
        <div class="item-list clearfix" :style="{ display: currentindex !== -1 ? 'block' : 'none' }"
            @mouseenter="keepPanel" @mouseleave="hidePanel">
            <div v-for="(c2, idx) in currentCategory" :key="c2.id">
                <dl class="fore">
                    <dt>
                        <a :data-categoryname="c2.name" :data-category2id="c2.id">{{ c2.name }}</a>
                    </dt>
                    <dd>
                        <em v-for="c3 in c2.children" :key="c3.name">
                            <a :data-categoryname="c3.name" :data-category3id="c3.id">{{ c3.name }}</a>
                        </em>
                    </dd>
                </dl>
            </div>
        </div>
    </div>
</template>

<script>
import { mapState } from 'vuex';
import _ from "lodash";

export default {
    name: 'CategoryMenu',
    data() {
        return {
            currentindex: -1,     // 当前激活的菜单索引
            timer: null           // 延迟隐藏定时器
        }
    },
    computed: { 
        ...mapState({
            categorylist: (state) => {
                return state.home.categorylist;
            }
        }),
        // 当前选中的一级分类的完整对象
        currentCategory() {      
            if (this.currentindex !== -1 && this.categorylist[this.currentindex]) {
                return this.categorylist[this.currentindex].children || [];
            }
            return [];
        }
    },
    methods: {
        // 鼠标进入菜单项
        changeindex: _.throttle(function (index) {
            // 清除之前的定时器
            if (this.timer) clearTimeout(this.timer);
            this.currentindex = index;
        }, 50),

        // 鼠标离开菜单项
        leaveindex() {
            // 延迟隐藏，给鼠标移动到面板留出时间
            this.timer = setTimeout(() => {
                this.currentindex = -1;
            }, 200);
        },

        // 鼠标进入面板时保持显示
        keepPanel() {
            if (this.timer) clearTimeout(this.timer);
        },

        // 鼠标离开面板时隐藏
        hidePanel() {
            this.timer = setTimeout(() => {
                this.currentindex = -1;
            }, 200);
        },
        gosearch(event) {
            let element = event.target;
            let { categoryname, category1id, category2id, category3id } = element.dataset;
            if (categoryname) {
                let location = { name: 'Search' };
                let query = { categoryname: categoryname }
                if (category1id) {
                    query.category1id = category1id;
                } else if (category2id) {
                    query.category2id = category2id;
                } else {
                    query.category3id = category3id;
                }
                if(this.$route.params){
                    location.params = this.$route.params;
                    location.query = query;
                    this.$router.push(location);
                }
                this.$store.dispatch('getSearchList',query);
            }
        }
    },
    beforeDestroy() {
        // 组件销毁时清除定时器
        if (this.timer) clearTimeout(this.timer);
    },
    mounted() {
    }
}
</script>

<style lang="scss" scoped>
.category-menu {
    position: relative;
    width: 200px;
    background: #fff;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    z-index: 100;

    a {
        color: #333;
    }

    .menu-list {
        margin: 0;
        padding: 0;
        list-style: none;
        position: relative;
    }

    .menu-item {
        position: relative;
    }

    .item-title {
        padding: 22.8px 15px;
        cursor: pointer;
        font-size: 14px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        transition: all 0.2s ease;
        position: relative;
        z-index: 101;

        i:first-child {
            margin-right: 8px;
            font-size: 16px;
        }

        .el-icon-arrow-down {
            font-size: 12px;
            color: #ccc;
            transition: transform 0.2s ease;
        }

        &:hover {
            background: #f5f5f5;
            color: #e4393c;
        }
    }

    // 激活状态的菜单项
    .menu {
        background: #cdcdcd;
        color: #e4393c;

        .el-icon-arrow-down {
            transform: rotate(-90deg);
            color: #e4393c;
        }
    }

    // 二三级菜单面板 - 固定位置，覆盖轮播图
    .item-list {
        position: absolute;
        left: 200px; // 紧贴侧边栏右侧
        top: 0; // 固定从顶部开始
        width: 950px;
        min-height: 400px;
        background: #fff;
        box-shadow: 2px 2px 12px rgba(0, 0, 0, 0.15);
        border-left: 1px solid #eee;
        z-index: 1000; // 确保覆盖轮播图
        padding: 20px;

        // 添加滚动条（如果内容过多）
        max-height: 500px;
        overflow-y: auto;

        // 自定义滚动条样式
        &::-webkit-scrollbar {
            width: 6px;
        }

        &::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 3px;
        }

        &::-webkit-scrollbar-thumb {
            background: #ccc;
            border-radius: 3px;

            &:hover {
                background: #999;
            }
        }
    }

    // 二级分类样式
    .fore {
        margin-bottom: 25px;

        &:last-child {
            margin-bottom: 0;
        }

        dt {
            font-weight: bold;
            font-size: 14px;
            margin-bottom: 12px;
            padding-bottom: 8px;
            border-bottom: 1px solid #f0f0f0;

            a {
                color: #333;
                text-decoration: none;
                transition: color 0.2s ease;

                &:hover {
                    color: #e4393c;
                }
            }
        }

        dd {
            margin: 0;
            display: flex;
            flex-wrap: wrap;
            gap: 8px 0;

            em {
                margin-right: 15px;
                font-style: normal;
                line-height: 1.5;

                a {
                    color: #666;
                    font-size: 12px;
                    text-decoration: none;
                    white-space: nowrap;
                    transition: color 0.2s ease;

                    &:hover {
                        color: #e4393c;
                    }
                }
            }
        }
    }
}
</style>