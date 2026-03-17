<template>
	<view class="body">

		<block v-if="goodsList.length > 0">
			<view class="good-list-v">
				<checkbox-group @change="allSelctedClick">
					<view class="good-list-header">
						<checkbox value="all" style="transform:scale(0.7)" :checked="allSelected" color="#8BC56C">
						</checkbox>
						<view class="good-list-header-text">{{$t('home.shopRecom')}}</view>
					</view>

				</checkbox-group>

				<checkbox-group @change="goodsCheck">
					<view v-for="(item, index) in goodsList" :key="index" class="goods-item-v">
						<view class="goods-left-v">
							<checkbox :value="item.id" style="transform:scale(0.7)" :checked="item.checked"
								color="#8BC56C"></checkbox>
							<image :src="item.goodsImageUrl" class="goods-image" mode="acspetFill"></image>
							<view class="goods-detail-v">
								<view class="goods-name">{{ item.goodsName }}</view>
								<view class="goods-sku">{{item.spceDes}}</view>
								<view class="goods-num">
									<view class="goods-price" v-if="userInfo.membershipLevel >= 1">
										{{ formatCurrency(item.vipPrice) }}{{$t('mine.yuan')}}
									</view>
									<view class="goods-price" v-else>{{ formatCurrency(item.price) }}{{$t('mine.yuan')}}
									</view>
									<u-number-box button-size="20" v-model="item.num" integer @change="goodsCountChange"
										min="0" :name="index"></u-number-box>
								</view>
							</view>
						</view>

					</view>

				</checkbox-group>
			</view>

			<view class="p-v"></view>
			<view class="op-v">
				<view class="all-selected-v">
					<checkbox-group @change="allSelctedClick">
						<checkbox value="all" style="transform:scale(0.7)" :checked="allSelected" color="#8BC56C">
						</checkbox>
					</checkbox-group>

					<view class="text444">{{$t('cart.allSelcted')}}</view>
				</view>
				<view class="op-right-v ">
					<view class="total-price" v-if="userInfo.membershipLevel >= 1">
						<text class="price-t2">
							{{$t('cart.heji')}}</text><text
							class="price-t3">{{ formatCurrency(totalVipPrice) }}{{$t('mine.yuan')}}</text>
					</view>
					<view class="total-price" v-else></text><text class="price-t2">
							{{$t('cart.heji')}}</text><text
							class="price-t3">{{ formatCurrency(totalPrice) }}{{$t('mine.yuan')}}</text></view>
					<view class="comi-btn" @click="submitClick">
						{{$t('cart.pay')}}({{$t('cart.gong')}}{{ totalNum }}{{$t('cart.jian')}})
					</view>
				</view>
			</view>
		</block>

		<block v-else>
			<view class="empyt-view">
				<image src="../../static/logo192.png" class="empty-img"></image>
				<view class="empty-text">{{$t('cart.empty')}}</view>
			</view>
		</block>

	</view>
</template>

<script>
	import request from '@/common/request.js';
	import {
		accMul,
		accAdd
	} from "@/common/util";

	export default {
		data() {
			return {
				allSelected: false,
				goodsList: [],
				userInfo: getApp().globalData.userInfo,
			}
		},

		components: {

		},

		onLoad(options) {

		},

		onShow() {
			this.loadData();
		},

		computed: {
			//总价
			totalPrice() {
				let array = this.goodsList;
				let p = 0;
				array.forEach(element => {
					if (element.checked) {
						let a = accMul(element.price, element.num)
						p = accAdd(p, a);
					}
				});

				return p.toFixed(2);
			},

			totalVipPrice() {
				let array = this.goodsList;
				let p = 0;
				array.forEach(element => {
					if (element.checked) {
						let a = accMul(element.vipPrice, element.num)
						p = accAdd(p, a);
					}
				});

				return p.toFixed(2);
			},

			//总件数
			totalNum() {
				let array = this.goodsList;
				let p = 0;
				array.forEach(element => {
					if (element.checked) {
						p = accAdd(p, element.num)

					}

				});
				return p;
			},
		},

		methods: {

			loadData() {
				request.cartGoodsList({}, "", res => {
					let array = res.data;
					if (array) {
						array.forEach(element => {
							element.checked = false;
						});
						this.goodsList = array;
						this.allSelected = false;
					}
				})


			},

			//数量变化
			goodsCountChange(e) {
				if (e.value == 0) {
					const __this = this;
					uni.showModal({
						title: this.$t('cart.delteTipTitle'),
						content: this.$t('cart.delteTipContent'),
						confirmText:this.$t('backcard.confirm333'),
						success: function(res) {
							if (res.confirm) {
								let data = __this.goodsList;
								let id = data[e.name].id
								__this.goodsList.splice(e.name, 1)
								__this.delteGoods(id)
								// __this.goodsList = data.filter(item => item.num != 0); 
							} else if (res.cancel) {
								__this.goodsList[e.name].num = 1;
								// __this.$forceUpdate()
							}
						}
					});
				} else {
					let ele = this.goodsList[e.name];
					let q = "?num=" + e.value + "&cartId=" + ele.id
					request.changeCartGoodsNum({}, q, res => {

					})
				}
			},

			//选中取消
			goodsCheck(e) {
				const values = e.detail.value;
				if (values) {
					let c = this.goodsList.length;
					this.goodsList.forEach(item => {
						item.checked = false;
						values.forEach(item2 => {
							if (item2 == item.id) {
								item.checked = true;
								c -= 1;
								return;
							}
						})
					})

					if (c == 0) {
						this.allSelected = true;
					} else {
						this.allSelected = false;
					}
				}


			},
			//全选
			allSelctedClick(e) {
				const values = e.detail.value;
				if (values.length) {
					this.goodsList.forEach(item => {
						item.checked = true;
					})
					this.allSelected = true;
				} else {
					this.goodsList.forEach(item => {
						item.checked = false;
					})
					this.allSelected = false;
				}
			},

			delteGoods(id) {
				request.deletCartsGoods({}, "?cartId=" + id, res => {

				})

			},


			//提交
			submitClick() {
				let array = this.goodsList;
				let goods = [];


				array.forEach(element => {
					if (element.checked) {
						console.log(element)
						element.totalPrice = accMul(element.price, element.num)
						element.totalVipPrice = accMul(element.vipPrice, element.num)
						let g = {
							goodsImageUrl: element.goodsImageUrl,
							goodsName: element.goodsName,
							id: element.id,
							skuId: element.goodsSkuId,
							skuSpecDetail: element.spceDes,
							price: element.price,
							vipPrice: element.vipPrice,
							num: element.num,
							totalPrice: element.totalPrice,
							totalVipPrice: element.totalVipPrice,
							canDeductionAmount: element.canDeductionAmount,
						}
						goods.push(g);
					}
				});
				if (goods.length > 0) {

					try {
						uni.setStorageSync('goods', goods)
						uni.navigateTo({
							url: "/pages/goods/createOrder?type=3"
						})
					} catch (e) {

					}


				} else {
					uni.showToast({
						title: this.$t('cart.selectedItemFirst'),
						icon: 'none'
					});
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

		},
	}
</script>

<style scoped>
	.body {
		background-color: white;
		display: flex;
		flex-direction: column;
		justify-content: center;
	}

	.goods-item-v {
		padding-left: 15px;
		padding-right: 15px;
		padding-top: 10px;
		padding-bottom: 10px;
		height: 90px;
		width: calc(100vw - 60px);
		background-color: white;
		display: flex;
		justify-content: space-between;

	}

	.goods-left-v {
		display: flex;
		align-items: center;
	}

	.check-box {
		flex-shrink: 0;
	}

	.goods-image {
		width: 90px;
		height: 90px;
		margin-left: 5px;
		flex-shrink: 0;
	}

	.goods-detail-v {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		height: 90px;
		margin-left: 5px;
	}

	.goods-name {
		color: #222222;
		font-size: 15px;
	}

	.goods-num {
		width: calc(100vw - 180px);
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.goods-sku {
		color: #999999;
		font-size: 13px;
	}

	.goods-price {
		flex-grow: 1;
		color: #3D3D3D;
		font-weight: bold;
		font-size: 16px;
	}

	.p-v {
		height: 70px;
		width: 100%;
		background-color: white;
	}

	.op-v {
		display: flex;
		position: fixed;
		height: 50px;
		left: 0;
		bottom: var(--window-bottom);
		width: 100%;
		background-color: white;
		align-items: center;
		justify-content: space-between;

	}

	.all-selected-v {
		margin-left: 15px;
		display: flex;
		align-items: center;
	}

	.op-right-v {
		display: flex;
		align-items: center;
	}

	.comi-btn {

		background-color: #8BC56C;
		min-width: 67px;
		padding-left: 3px;
		padding-right: 3px;
		height: 34px;
		border-radius: 4px;
		color: white;
		font-size: 14px;
		text-align: center;
		line-height: 34px;
		margin-right: 15px;
		margin-left: 7px;
	}

	.total-price {}

	.price-t1 {
		color: #999999;
		font-size: 12px;
	}

	.price-t2 {
		color: #222222;
		font-size: 12px;
	}

	.price-t3 {
		color: #8BC56C;
		font-size: 16px;
		font-weight: bold;
	}

	.good-list-v {
		overflow: hidden;
		border: 1px solid #EFEFEF;
		border-radius: 4px;
		margin-left: 15px;
		margin-right: 15px;
	}

	.good-list-header {
		background: rgba(52, 106, 255, 0.03);
		display: flex;
		align-items: center;
		height: 36px;
		padding-left: 15px;
	}

	.good-list-header-text {
		color: #333333;
		font-size: 14px;
		font-weight: 500;
		margin-left: 3px;
	}

	.text444 {
		color: #999999;
		font-size: 14px;
	}

	.empyt-view {
		display: flex;
		align-items: center;
		flex-direction: column;
		justify-content: center;
		height: 80vh;
	}

	.empty-img {
		width: 200px;
		height: 183px;
	}

	.empty-text {
		margin-top: 24px;
		color: #999999;
		font-size: 14px;
	}
</style>