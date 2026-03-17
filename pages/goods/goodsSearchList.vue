<template>
	<view class="body">
		<view class="nav-view">
			<view class="app-name-view">
				<view class="app-name2">Treat Tea</view>
				<view class="app-name1">{{$t('app.name')}}</view>
			</view>
			<view class="search-view">
				<u-search :placeholder="$t('home.searchPlacholder')" v-model="searchValue" :showAction="false"
					@search="search"></u-search>
			</view>
		</view>


		<view class="goods-setcion">
			<view v-for="(item, index) in shopData" :key="index" class="goods-view" @click="toGoodsDetail(item)">
				<block v-if="item.id">
					<image class="goods-image" mode="aspectFill" :src="item.imageUrl"></image>
					<view class="goods-name">{{item.name}}</view>
					<view class="goods-int">{{item.indexDes}}</view>
					<view class="goods-price-v">
						<text class="goods-price"><text
								class="goods-price2">{{formatCurrency(item.price)}}{{$t('mine.yuan')}}</text></text>
					</view>
					<!-- <text
						class="goods-sell">{{$t('home.saleCount')}}{{item.saleCount}}</text> -->
					<!-- <view class="pv-text">{{item.pv ? formatCurrency(item.pv) : 0}}PV</view> -->
				</block>

			</view>
		</view>

	</view>
</template>

<script>
	import request from '@/common/request.js';
	export default {
		data() {
			return {
				searchValue: '',
				shopData: [],
				isloading: false,
				navHeight: "",
			}
		},

		onReady() {
			const {
				statusBarHeight
			} = uni.getSystemInfoSync();
			this.navHeight = statusBarHeight + 62 + "px"
		},

		onLoad(options) {
			if (options.value) {
				this.searchValue = options.value;
				this.search(options.value)
			}
		},
		methods: {
			search(e) {
				if (this.isloading || !e) {
					return;
				}
				this.isloading = true;
				let p = "?searchValue=" + e;
				request.searchGoods({}, p, res => {
					this.isloading = false;
					let data = res.data;

					if (data && data.length % 2 != 0) {
						data.push({})
					}
					this.shopData = data;
				}, e => {
					this.isloading = false;
				})

			},



			toGoodsDetail(item) {
				if (!item.id) {
					return;
				}
				let type = 1;
				if (item.type == 'goods') {
					type = 1;
				} else if (item.type == 'ordinaryPackage') {
					type = 2;
				} else if (item.type == 'collectionPackage') {
					type = 3;
				}
				uni.navigateTo({
					url: '/pages/goods/goodsDetail?goodsId=' + item.id + "&type=" + type
				})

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
		}
	}
</script>

<style scoped>
	.body {
		background-color: #EFEFEF;
	}

	.nav-view {
		background-color: #9FB73D;
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: center;
		padding-left: 10px;
		padding-right: 10px;
	}

	.app-name-view {
		margin-left: 15px;
		display: flex;
		flex-direction: column;
		align-items: center;
		margin-right: 15px;
		flex-shrink: 0;
	}

	.app-name1 {
		color: white;
		font-size: 13px;
	}

	.app-name2 {
		color: white;
		font-size: 17px;
		font-weight: bold;
	}

	.search-view {
		flex-grow: 1;
	}

	.lan-image {
		width: 28px;
		height: 28px;
		margin-left: 15px;
		margin-right: 15px;
		flex-shrink: 0;
	}

	.goods-setcion {
		margin-top: 10px;
		display: flex;
		flex-wrap: wrap;
		justify-content: space-around;
		background-color: white;
	}

	.goods-view {
		width: 170px;
		height: 240px;
		background-color: white;
		margin-bottom: 10px;
	}

	.goods-image {
		width: 166px;
		height: 156px;
	/* 	border: solid 2px #8BC56C; */

	}

	.goods-view2 {
		width: 100%;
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
		/* font-size: 20px;
			color: #8BC56C; */
	}

	.goods-sell {
		font-size: 11px;
		color: #A3A3A3;
		margin-left: 5px;
	}

	.back {
		background-color: white;
	}

	.pv-text {
		margin-top: 3px;
		color: rgb(82, 179, 229);
		font-size: 12px;
		font-weight: bold;
	}
</style>