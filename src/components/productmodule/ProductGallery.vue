<template>
    <div class="product-gallery">
        <div class="main-image">
            <el-image :src="currentMainImage" fit="contain" :preview-src-list="imageList" @click="previewImage" />
        </div>
        <!-- <div class="thumbnail-list" v-if="images.length > 2">
            <div v-for="(img, index) in images" :key="index"
                :class="['thumbnail', { active: currentMainImage === img }]" @click="selectImage(img)">
                <el-image :src="img" fit="cover" />
            </div>
        </div> -->
    </div>
</template>

<script>
export default {
    name: 'ProductGallery',
    props: {
        images: {
            type: Array,
            default: () => []
        },
        mainImage: {
            type: String,
            default: ''
        }
    },
    data() {
        return {
            currentMainImage: ''
        }
    },
    computed: {
        imageList() {
            return this.images
        }
    },
    watch: {
        mainImage: {
            handler(newVal) {
                if (newVal) {
                    this.currentMainImage = newVal
                }
            },
            immediate: true
        },
        images: {
            handler(newVal) {
                if (newVal && newVal.length && !this.currentMainImage) {
                    this.currentMainImage = newVal[0]
                }
            },
            immediate: true
        }
    },
    methods: {
        selectImage(img) {
            this.currentMainImage = img
            this.$emit('change', img)
        },
        previewImage() {
            // 图片预览功能
        }
    }
}
</script>

<style lang="scss" scoped>
.product-gallery {
    .main-image {
        width: 100%;
        height: 400px;
        border: 1px solid #eee;
        margin-bottom: 15px;
        cursor: pointer;

        ::v-deep .el-image {
            width: 100%;
            height: 100%;
        }
    }

    .thumbnail-list {
        display: flex;
        gap: 10px;

        .thumbnail {
            width: 80px;
            height: 80px;
            border: 1px solid #eee;
            cursor: pointer;
            transition: all 0.3s;

            &.active {
                border-color: #e4393c;
            }

            &:hover {
                border-color: #e4393c;
            }

            ::v-deep .el-image {
                width: 100%;
                height: 100%;
            }
        }
    }
}
</style>