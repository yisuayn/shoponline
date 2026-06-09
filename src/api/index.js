// API的统一管理
import service from "@/api/request";

export const HomeApi = {
    reqcategorylist: () => service({ url: '/getBaseCategoryList', method: 'GET' }),//获取菜单列表
    reqgetNewsInfo: () => service({ url: '/getNewsInfo', method: 'GET' }),//获取咨询列表
};
export const OrderApi = {
    RepUserOrder: () => service({ url: '/getUserOrder', method: 'GET' }),//获取用户订单列表
}
export const CarouselApi = {
    ReqCarousel: () => service({ url: '/getCarousel', method: 'GET' }),//获取轮播图数据
}

export const SearchApi = {
    ReqSearchList: (params) => service({ url: '/getProductList', method: 'GET', params: params })
}
export const ProductApi = {
    ReqDetail: (id) => service({ url: `/ProductDetail/${id}`, method: 'GET',})
}