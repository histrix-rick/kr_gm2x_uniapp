<template>
	<view class="body">
		
		
		<view class="goods-setcion">
			<view v-for="(item, index) in shopData" :key="index" class="goods-view" @click="toGoodsDetail(item.id)">
				<block v-if="item.id">
					<image class="goods-image" mode="aspectFill" :src="type == 1 ? item.goodsImageUrl : item.packageImageUrl"></image>
					<view class="goods-name">{{type == 1 ? item.goodsName : item.packageName}}</view>
					<view class="goods-int">{{item.indexDes}}</view>
					<view class="goods-price-v">
						<text class="goods-price"><text class="goods-price2">{{formatCurrency(item.price)}}{{$t('mine.yuan')}}</text></text>
					</view>
					<!-- <text class="goods-sell">{{$t('home.saleCount')}}{{item.saleCount}}</text> -->
					<!-- <view class="pv-text">{{item.pv ? formatCurrency(item.pv) : 0}}PV</view> -->
				</block>
				
			</view>
		</view>
		<uni-load-more class="back" :status="status" :contentText="contentText"></uni-load-more>
		<block v-if="isLogin">
			<u-tabbar :value="value" @change="tabChange" :fixed="true" :placeholder="true" :safeAreaInsetBottom="true"
				inactiveColor="#333333" activeColor="#8BC56C" class="tab" :border="false">
				<u-tabbar-item >
					<image class="tab-image" slot="inactive-icon" src="../../static/tab_home.png"></image>
					<image class="tab-image" slot="active-icon" src="../../static/tab_home_selected.png"></image>
				</u-tabbar-item>
				<u-tabbar-item >
					<image class="tab-image" slot="inactive-icon" src="../../static/tab_wealth.png"></image>
					<image class="tab-image" slot="active-icon" src="../../static/tab_wealth_selected.png"></image>
				</u-tabbar-item>
				<u-tabbar-item >
					<image class="tab-image" slot="inactive-icon" src="../../static/tab_cart.png"></image>
					<image class="tab-image" slot="active-icon" src="../../static/tab_cart_selected.png"></image>
				</u-tabbar-item>
				<u-tabbar-item >
					<image class="tab-image" slot="inactive-icon" src="../../static/tab_mine.png"></image>
					<image class="tab-image" slot="active-icon" src="../../static/tab_mine_selected.png"></image>
				</u-tabbar-item>
			</u-tabbar>
		</block>
		<block v-else>
			<u-tabbar :value="value" @change="tabChange" :fixed="true" :placeholder="true" :safeAreaInsetBottom="true"
				inactiveColor="#333333" activeColor="#8BC56C" class="tab" :border="false">
				<u-tabbar-item >
					<image class="tab-image" slot="inactive-icon" src="../../static/tab_home.png"></image>
					<image class="tab-image" slot="active-icon" src="../../static/tab_home_selected.png"></image>
				</u-tabbar-item>
				<u-tabbar-item >
					<image class="tab-image" slot="inactive-icon" src="../../static/tab_cart.png"></image>
					<image class="tab-image" slot="active-icon" src="../../static/tab_cart_selected.png"></image>
				</u-tabbar-item>
				<u-tabbar-item >
					<image class="tab-image" slot="inactive-icon" src="../../static/tab_mine.png"></image>
					<image class="tab-image" slot="active-icon" src="../../static/tab_mine_selected.png"></image>
				</u-tabbar-item>
			</u-tabbar>
		</block>
		
	</view>
</template>

<script >
	
	import request from '@/common/request.js';
	
	export default {
		data() {
			return {
				value : -1,
				type: '', //1 == 商城 ， 2 == 礼包 3==收藏区礼包
				shopData: [],
				title: "",
				pageIndex: 1,
				status: "more", //more/loading/noMore
				contentText: {contentdown:  this.$t('home.scrollForMore'), contentrefresh: this.$t('home.loading'), contentnomore:this.$t('home.noMore')},
				isLogin: false,
			}
		},
		
		onLoad(options) {
			if (options.type) {
				this.type = options.type;
				this.title = options.title;
				this.fetchMore()
			}
			
			if (getApp().globalData.token) { 
				this.isLogin = true;
			}
		},
		
		onReady() {
			uni.setNavigationBarTitle({
				title:this.title
			})
			
		},
		
		onReachBottom() {
			this.fetchMore()
		},
		
		methods: {
			
			fetchMore() {
				if (this.status != "more") {
					return;
				}
				this.status = "loading";
				const __this = this;
				if (this.type == 1) {
					let p = "?pageSize=10&pageNum=" + this.pageIndex;
					request.goodsList({}, p, res => {
						let data = res.data;
						if (!data || data.length < 10) {
							__this.status = "noMore";
						}else {
							__this.status = "more";
						}
						if (data && data.length % 2 != 0) {
							data.push({})
						}
						__this.shopData = __this.shopData.concat(data);
						__this.pageIndex += 1;
					})
				}else if (this.type == 2) {
					
					let p = "?pageSize=10&pageNum=" + this.pageIndex + "&packageType=1";
					request.goodsGiftList({}, p, res => {
						let data = res.data;
						if (!data || data.length < 10) {
							__this.status = "noMore";
						}else {
							__this.status = "more";
						}
						if (data && data.length % 2 != 0) {
							data.push({})
						}
						__this.shopData = __this.shopData.concat(data);
						__this.pageIndex += 1;
					})
					
				}else if (this.type == 3) {
					
					let p = "?pageSize=10&pageNum=" + this.pageIndex + "&packageType=2";
					request.goodsGiftList({}, p, res => {
						let data = res.data;
						if (!data || data.length < 10) {
							__this.status = "noMore";
						}else {
							__this.status = "more";
						}
						if (data && data.length % 2 != 0) {
							data.push({})
						}
						__this.shopData = __this.shopData.concat(data);
						__this.pageIndex += 1;
					})
					
				}
			},
			
			
			toGoodsDetail(id) {
				if (id) {
					uni.navigateTo({
						url:'/pages/goods/goodsDetail?goodsId=' + id + "&type=" + this.type
					})
				}
				
			},
			
			formatCurrency(number) {
				if (typeof number !== 'number') {
					number = parseFloat(number)
				}
				if (number == 0) {
					return 0
				}
			  const numberStr = number.toFixed(0).replace(/^0+/, '');
			  const formatted = numberStr.replace(/\d{1,3}(?=(\d{3})+(\.\d*)?$)/g, '$&,');
			  return formatted.replace(/,\d{2}$/, '');
			},
			
			tabChange(e) {
				console.log(e)
				this.value = e;
				if (this.isLogin) {
					if (e == 0) {
						//首页
						uni.switchTab({
							url:'/pages/tabbars/home'
						})
						
					}else if (e == 1) {
						uni.switchTab({
							url:'/pages/tabbars/wealth'
						})
					}else if (e == 2) {
						uni.switchTab({
							url:'/pages/tabbars/cart'
						})
					}else if (e == 3) {
						uni.switchTab({
							url:'/pages/tabbars/mine'
						})
					}
				}else {
					if (e == 0) {
						//首页
						uni.switchTab({
							url:'/pages/tabbars/home'
						})
						
					}else if (e == 1) {
						uni.switchTab({
							url:'/pages/tabbars/cart'
						})
					}else if (e == 2) {
						uni.switchTab({
							url:'/pages/tabbars/mine'
						})
					}
				}
				
			},
		},
		
	}
		
</script>

<style scoped>
	.body {
	/* 	background-color: #EFEFEF; */
		min-height: 100vh;
	}
	.scroll-v {
		
		width: 100%;
		background-color: #8BC56C;
	}
.goods-setcion {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-around;
		background-color: white;
	}
.goods-view {
		width: 170px;
		/* height: 240px; */
		background-color: white;
		margin-bottom: 10px;
	}
	.goods-image {
		width: 166px;
		height: 156px;
		/* border: solid 2px #8BC56C; */
		
	}
	
	.goods-view2 {
		width: 100%;
		height: 270px;
		background-color: white;
		margin-bottom: 10px;
		padding-left: 10px;
		padding-right: 10px;
	}
	.goods-image2 {
		width: calc(100vw - 20px - 4px);
		height: 175px;
		border: solid 2px #D5C6A7;
		
		
	}
	.goods-name {
		margin-top: 4px;
		font-size: 14px;
		white-space: nowrap; 
		overflow: hidden; 
		text-overflow: ellipsis;
		color: #3D3D3D;
	}
	.goods-int {
		margin-top: 2px;
		font-size: 12px;
		white-space: nowrap;
		overflow: hidden; 
		text-overflow: ellipsis;
		color: #8BC56C;
	}
	.goods-price-v {
		margin-top: 5px;
	}
	.goods-price {
		font-size: 12px;
		color: #8BC56C;
	}
	.goods-price2 {
		color: #3D3D3D;
		font-size: 17px;
		font-weight: bold;
		/* font-weight: bold;
		font-size: 20px;
		color: #8BC56C; */
	}
	.pv-text {
		margin-top: 3px;
		color: rgb(82, 179, 229);
		font-size: 12px;
		font-weight: bold;
	}
	.goods-sell {
		font-size: 11px;
		color: #A3A3A3;
		margin-left: 5px;
	}
	.back {
		background-color: white;
	}
	
	.tab {
		background-color: white;
	}
	.tab-image {
		width: 24px;
		height: 24px;
	}
	
	.tab ::v-deep .u-tabbar__content {
		background: #ffffff !important;
	}
</style>