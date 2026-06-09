<template>
    <div class="product-guarantee">
        <div class="guarantee-item" v-for="item in guaranteeList" :key="item.title">
            <i :class="item.icon"></i>
            <div class="guarantee-content">
                <h4>{{ item.title }}</h4>
                <p>{{ item.description }}</p>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'ProductGuarantee',
    data() {
        return {
            guaranteeList: [
                {
                    icon: 'el-icon-check',
                    title: '正品保证',
                    description: '所有商品均为官方正品，支持验证'
                },
                {
                    icon: 'el-icon-refresh',
                    title: '7天无理由退货',
                    description: '签收后7天内，商品完好可申请无理由退货'
                },
                {
                    icon: 'el-icon-truck',
                    title: '极速退款',
                    description: '退货审核通过后，24小时内极速退款'
                },
                {
                    icon: 'el-icon-service',
                    title: '专业客服',
                    description: '7x24小时专业客服为您服务'
                },
                {
                    icon: 'el-icon-time',
                    title: '延长保修',
                    description: '购买延保服务，享受更长保修期'
                },
                {
                    icon: 'el-icon-s-promotion',
                    title: '价格保护',
                    description: '购买后7天内降价，可申请价格保护'
                }
            ]
        }
    }
}
</script>

<style lang="scss" scoped>
.product-guarantee {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    padding: 20px;

    .guarantee-item {
        display: flex;
        gap: 15px;
        padding: 15px;
        background: #fafafa;
        border-radius: 8px;

        i {
            font-size: 36px;
            color: #e4393c;
        }

        .guarantee-content {
            h4 {
                margin: 0 0 8px;
                font-size: 14px;
                color: #333;
            }

            p {
                margin: 0;
                font-size: 12px;
                color: #999;
            }
        }
    }
}
</style>