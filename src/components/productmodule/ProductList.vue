<template>
    <div :class="['product-list', layout]">
        <div v-for="product in products" :key="product.id" class="product-item" @click="goToDetail(product.id)">
            <div class="product-image">
                <el-image :src="product.images[0]" fit="cover" lazy />
                <div class="product-tag" v-if="product.tag">{{ product.tag }}</div>
            </div>
            <div class="product-info">
                <h4 class="product-name">{{ product.name }}</h4>
                <div class="product-price">
                    <span class="current-price">¥{{ product.price }}</span>
                    <span class="original-price" v-if="product.originalPrice">¥{{ product.originalPrice }}</span>
                </div>
                <div class="product-sales">已售 {{ product.salesCount }} 件</div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'ProductList',
    props: {
        products: {
            type: Array,
            default: () => []
        },
        layout: {
            type: String,
            default: 'grid', // grid, horizontal
            validator: (val) => ['grid', 'horizontal'].includes(val)
        }
    },
    methods: {
        goToDetail(id) {
            this.$router.push(`/product/${id}`)
        }
    }
}
</script>

<style lang="scss" scoped>
.product-list {
    &.grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 20px;

        .product-item {
            cursor: pointer;
            transition: transform 0.3s;

            &:hover {
                transform: translateY(-5px);
                box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
            }
        }
    }

    &.horizontal {
        display: flex;
        gap: 20px;
        overflow-x: auto;
        padding-bottom: 10px;

        .product-item {
            flex-shrink: 0;
            width: 220px;
            cursor: pointer;
        }
    }

    .product-item {
        background: #fff;
        border-radius: 8px;
        overflow: hidden;

        .product-image {
            position: relative;
            width: 100%;
            height: 220px;
            overflow: hidden;

            ::v-deep .el-image {
                width: 100%;
                height: 100%;
                transition: transform 0.3s;
            }

            &:hover ::v-deep .el-image {
                transform: scale(1.05);
            }

            .product-tag {
                position: absolute;
                top: 10px;
                left: 10px;
                background: #e4393c;
                color: #fff;
                padding: 2px 8px;
                border-radius: 2px;
                font-size: 12px;
            }
        }

        .product-info {
            padding: 12px;

            .product-name {
                margin: 0 0 8px;
                font-size: 14px;
                color: #333;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
            }

            .product-price {
                .current-price {
                    font-size: 18px;
                    color: #e4393c;
                    font-weight: bold;
                }

                .original-price {
                    font-size: 12px;
                    color: #999;
                    text-decoration: line-through;
                    margin-left: 8px;
                }
            }

            .product-sales {
                font-size: 12px;
                color: #999;
                margin-top: 5px;
            }
        }
    }
}
</style>