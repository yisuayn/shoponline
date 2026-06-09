<template>
    <el-carousel :interval="5000" height="400px" width="40%">
        <el-carousel-item v-for="item in carouselData" :key="item.id">
            <div class="carousel-content" :style="{ backgroundImage: 'url(' + item.imageUrl + ')' }">
                <div class="carousel-text">
                    <h2>{{ item.title }}</h2>
                    <p>{{ item.description }}</p>
                    <el-button type="primary" round v-show="item.linkUrl" @click="gotolink(item.linkUrl)">{{ item.buttonText }}</el-button>
                </div>
            </div>
        </el-carousel-item>
    </el-carousel>
</template>

<script>
import { start } from 'nprogress';
import { mapState } from 'vuex';

export default {
    data() {
        return {
            linkUrl: '',
        }
    },
    mounted() {
        this.$store.dispatch('getCarouselLsit');
    },
    computed: {
        ...mapState({
            carouselData: (state) => {
                return state.carousel.carousellist;
            }
        })
    },
    methods:{
        gotolink(linkUrl){
            if(linkUrl){
                window.open(linkUrl,"_blank")
            }
        }
    }
}
</script>

<style>
.carousel-content {
    height: 100%;
    background-size: cover;
    background-position: center;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
}

.carousel-text {
    text-align: center;
    color: white;
    background: rgba(0, 0, 0, 0.5);
    padding: 30px;
    border-radius: 10px;
    backdrop-filter: blur(5px);
}

.carousel-text h2 {
    font-size: 32px;
    margin-bottom: 15px;
}

.carousel-text p {
    font-size: 16px;
    margin-bottom: 20px;
}

.el-carousel__item:nth-child(2n) {
    background-color: #99a9bf;
}

.el-carousel__item:nth-child(2n+1) {
    background-color: #d3dce6;
}
</style>