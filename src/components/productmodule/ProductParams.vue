<template>
    <div class="product-params">
        <table class="params-table">
            <tr v-for="(value, key) in params" :key="key">
                <td class="param-key">{{ key }}</td>
                <td class="param-value">{{ value }}</td>
            </tr>
        </table>
    </div>
</template>

<script>
export default {
    name: 'ProductParams',
    props: {
        params: {
            type: Object,
            default: () => ({})
        }
    }
}
</script>

<style lang="scss" scoped>
.product-params {
    padding: 20px;

    .params-table {
        width: 100%;
        border-collapse: collapse;

        tr {
            border-bottom: 1px solid #f0f0f0;
        }

        td {
            padding: 12px 0;
        }

        .param-key {
            width: 150px;
            color: #999;
            font-weight: normal;
        }

        .param-value {
            color: #666;
        }
    }
}
</style>