<template>
	<view class="bpdu">
		<view class="gap"></view>
		<view class="address-v"  v-if="data.sendType != 'self' ">
			<image src="../../static/order_address_icon.png" class="address-image"></image>
			<view class="address-content-v">
				<view class="address-content">{{data.shippingAddress}}</view>
				<view class="address-info">{{data.shippingUserName }} {{data.shippingPhone}}</view>
			</view>
		</view>
		<view class="goods-back-view">
			<block v-for="(order, orderIndex) in data.orderItemList" :key="orderIndex">
				<view class="order-item" @click="toOrderDetailClick(order)">
					<view class="order-item-content">
						<image class="goods-image" :src="order.goodsImage" mode="aspectFill"></image>
						<view class="order-right-view">
							<view class="order-name-price-v">
								<view class="goods-name">{{order.goodsName}}</view>
								<view class="goods-price-v"><text class="goods-price2"></text> <text
										class="goods-price">{{formatCurrency(order.actualAmount)}}{{$t('mine.yuan')}}</text></view>
							</view>
							<view class="sku-num-view">
								<view class="sku-t">{{order.goodsSkuSpceDes ? order.goodsSkuSpceDes : ""}}</view>
								<view class="sku-view">{{$t('orderlist.gong')}}{{order.goodsNum}}{{$t('orderlist.jian')}}</view>

							</view>
							<view></view>

						</view>
					</view>

				</view>
			</block>
			<view class="time-view" v-if="data.orderStatus == 1 && data.timeCount">
				<u-count-down :time="data.timeCount" format="HH:mm:ss"></u-count-down>
				<text>{{$t('orderlist.afterClose')}}</text>
			</view>
		</view>

		<view class="order-info-view">
			<view class="info-one">
				<view class="info-title">{{$t('orderDetail.acMoney')}}</view>
				<view class="sn-text"><text class="text90">{{$t('orderlist.youhuiquangongjian')}}{{formatCurrency(data.couponAmount)}}{{$t('mine.yuan3')}}{{$t('orderlist.youhuiquangongjian2')}}</text><text class="text91"> {{$t('orderlist.heji')}}</text><text class="text92">{{formatCurrency(data.actualAmount)}}{{$t('mine.yuan')}}</text></view>
			</view>
			<view class="info-two">
				<view class="info-title">{{$t('orderDetail.orderSn')}}</view>
				<view class="sn-view">
					<view class="sn-text">{{data.orderSn}}</view>
					<view class="line"></view>
					<view class="copy-btn" @click="copyClick">{{$t('orderDetail.copy')}}</view>
				</view>
			</view>
			<view class="info-two">
				<view class="info-title">{{$t('orderDetail.statues')}}</view>
				<view class="sn-text">{{orderStatues}}</view>
			</view>
			<view class="info-two">
				<view class="info-title">{{$t('orderDetail.createTime')}}</view>
				<view class="sn-text">{{data.createTime}}</view>
			</view>
			<view class="info-two">
				<view class="info-title">{{$t('order.logisticsType22')}}</view>
				<view class="sn-text" v-if="data.sendType == 'send'">{{ this.$t('order.sendType') }}</view>
				<view class="sn-text" v-if="data.sendType == 'self'">{{  this.$t('order.selfType')}}</view>
			</view>
			<view class="info-two" v-if="data.sendType == 'send'">
				<view class="info-title">{{$t('orderDetail.fee')}}</view>
				<view class="sn-text">{{feeString}}</view>
			</view>
			<view class="info-two" >
				<view class="info-title">{{$t('orderDetail.payStatue')}}</view>
				<view class="sn-text">{{payStatuesString}}</view>
			</view>
			<view class="info-two" v-if="payString">
				<view class="info-title">{{$t('orderDetail.payWay')}}</view>
				<view class="sn-text">{{payString}}</view>
			</view>
			<view class="info-two" v-if="data.shippingTime">
				<view class="info-title">{{$t('orderDetail.sendTime')}}</view>
				<view class="sn-text">{{data.shippingTime}}</view>
			</view>
			
		</view>
		<view class="bb-view"></view>
		<view class="op-view">
			<view class="send-btn" v-if="data.orderStatus == 1"  @click.stop="cacenlClick">{{$t('orderlist.cancelOrder')}}</view>
			<view class="send-btn"  v-if="(data.orderStatus == 3 || data.orderStatus == 4) && data.sendType == 'send'">{{$t('orderlist.look')}}</view>
			<view class="send-btn2" v-if="data.orderStatus == 3" @click.stop="confirmOrder">{{$t('orderlist.confirmOrder')}}</view>
			<view class="send-btn2" v-if="data.orderStatus == 8" @click.stop="confirmTakeOrder">{{$t('orderlist.takeOfficeConfirm')}}</view>
			<view class="pay-btn" v-if="data.orderStatus == 1 " @click.stop="payCont">{{$t('orderlist.pay')}}</view>
			<view class="finsh-btn" v-if="data.orderStatus == 4 ">{{$t('orderlist.finish')}}</view>
		</view>
<payWayCom :openPopup.sync="showPayWay" @selectedPayWay="selectedPayWay" @close="closePayWay"></payWayCom> 
		<!-- 支付-输入密码 -->
		<popupPwd :openPopup.sync="showPwd" @payBalanceEvent="passwrodFinish" @close="closePwd"/>
	</view>
</template>

<script>
	import payWayCom from "@/components/payWayCom.vue";
	import popupPwd from "@/components/popupPwd.vue";
	import request from '@/common/request.js';
	
	export default {
		data() {
			return {
				data: {},
				showPayWay: false,
				showPwd: false,
			}
		},
		components: {
		    payWayCom,
			popupPwd
		},
		onLoad() {
			const __this = this;
			uni.getStorage({
				key: 'order_detail',
				success: function(res) {
					__this.data = res.data;
				}
			});
		},

		computed: {
			orderStatues() {
				switch (this.data.orderStatus) {
					case 1:
						return this.$t('orderlist.orderWaitPay')
						break;
					case 2:
						return this.$t('orderlist.orderWaitSend')
						break;
					case 3:
						return this.$t('orderlist.orderWaitSign')
						break;
					case 4:
						return this.$t('orderlist.orderFinish')
						break;
					case 5:
						return this.$t('orderlist.orderPayFail')
						break;
					case 6:
						return this.$t('orderlist.orderCancel')
						break;
					case 7:
						return this.$t('orderlist.orderRetrun')
						break;
					case 8:
						return this.$t('orderlist.waitTakeOffice')
						break;
					default:
						return ""
						break;
				}
			},
			
			payString() {
				if (this.data.paymentMethod == 'wallet') {
					return this.$t('orderlist.walletPay')
				}
				return ""
			},
			
			payStatuesString() {
				if (this.data.paymentStatus == 1) {
					return this.$t('orderlist.waitPay')
				}else if (this.data.paymentStatus == 2) {
					return this.$t('orderlist.paid')
				}else if (this.data.paymentStatus == 3) {
					return this.$t('orderlist.paidReturn')
				}
				return ""
			},
			
			feeString() {
				if (parseFloat(this.data.orderFreight) == 0) {
					return this.$t('orderlist.feeZero')
				}else {
					
					return this.formatCurrency(this.data.orderFreight)
				}
			},
		},

		methods: {
			//继续付款
			payCont() {
				this.showPayWay = true;
			},
			
			selectedPayWay(e) {
				// this.showPayWay = false;
				// console.log(e)
				// if (e) {
				// 	this.showPwd = true;
				// }
				
				this.showPayWay = false;
				console.log(e)
				if (e) {
					if (e == 1) {
						this.showPwd = true;
					}else {
						this.payWithEasyPay(e)
					}
					
				}
			},
			
			//easypay
			payWithEasyPay(e) {
				console.log("easypay start");
				let type = e - 1;
			
				let p = "?orderSn=" + this.data.orderSn + "&payType=" + type
				request.easypayInfo({}, p, res => {
					if (res.data) {
						//window.open(res.data);
						// #ifdef APP-PLUS
						plus.runtime.openURL(res.data)
						// #endif
						// #ifdef WEB
						window.location.href = res.data;
						// #endif
						
					}else {
						uni.showToast({
							icon:"none",
							title:'fail'
						})
					}
				})
			},
			
			closePayWay() {
				this.showPayWay = false;
			},
			
			passwrodFinish(e) {
				this.showPwd = false;
				this.pay(e);
			},
			
			closePwd() {
				this.showPwd = false;
			},
			
			pay(pwd) {
				let p =  "?orderSn=" + this.data.orderSn + "&password=" + pwd;
				request.balancePayOrder({}, p, res => {
					uni.navigateTo({
						url:"/pages/goods/paySucesss"
					})
					this.data.orderStatus = 2
				}, error => {
					if (error.code == 1001) {
					    this.showPayKind = false;
					    uni.showModal({
					        content: this.$t('payTips.tips1'),
					        confirmColor: '#8BC56C',
					        success: function (res) {
					            if (res.confirm) {
					                uni.navigateTo({
					                    url:"/pages/loginRegist/forgetPassword?type=changePayPwd"
					                })
					
					            } else if (res.cancel) {
					
					            }
					        }
					    });
					}
				})
			},
			

			
			//取消订单
			cacenlClick() {
				let p = "?orderSn=" + this.data.orderSn
				const __this = this;
				request.cancelOrder({}, p , res => {
					uni.showToast({
						title:__this.$t('bankCard.success'),
						icon:"success"
					})
					__this.data.orderStatus = 6

				})
			},
			
			//确认提货
			confirmTakeOrder() {
				const __this = this;
				let p = "?orderSn=" + this.data.orderSn
				uni.showModal({
					content: this.$t('orderlist.confirmTakeTips2'),
					success: function (res) {
						if (res.confirm) {
							request.confirmOfficeOrder({}, p , res => {
								uni.showToast({
									title:__this.$t('bankCard.success'),
									icon:"success"
								})
								__this.data.orderStatus = 4
							})
						} else if (res.cancel) {
							
						}
					}
				});
			},
			
			//确认收货
			confirmOrder() {
				let p = "?orderSn=" + this.data.orderSn
				const __this = this;
				
				uni.showModal({
					content: __this.$t('orderlist.confirmTakeTips1'),
					confirmText: __this.$t('orderlist.confirmTakeTips1confirm'),
					success: function (res) {
						if (res.confirm) {
							request.confirmOrder({}, p , res => {
								uni.showToast({
									title:__this.$t('bankCard.success'),
									icon:"success"
								})
								__this.data.orderStatus = 4
							})
							
						} else if (res.cancel) {
							
						}
					}
				});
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
			
			copyClick() {
				const __this = this;
				uni.setClipboardData({
					data: __this.data.orderSn,
					success: function () {
						uni.showToast({
							title:__this.$t('orderlist.tip2'),
							icon:"success"
						})
					}
				});
			},
		}
	}
</script>

<style scoped>
	.bpdu {
		background-color: #F6F7F9;
		min-height: 100vh;
	}

	.gap {
		height: 10px;
	}

	.address-v {
		display: flex;
		align-items: center;
		width: calc(100vw - 52px);
		padding: 16px;
		margin-left: 10px;
		background-color: white;
		border-radius: 8px;
	}

	.address-image {
		width: 24px;
		height: 24px;
		flex-shrink: 0;
	}

	.address-content-v {
		margin-left: 10px;
	}

	.address-content {
		font-size: 14px;
		color: #333333;
		font-weight: 700;
	}

	.address-info {
		margin-top: 10px;
		font-size: 14px;
		color: #999999;
	}

	.goods-back-view {
		background-color: white;
		width: calc(100vw - 40px);
		margin-left: 10px;
		margin-top: 10px;
		padding: 10px;
	}

	.order-item {
		margin-bottom: 10px;

	}

	.order-item-content {
		display: flex;

	}

	.goods-image {
		border-radius: 4px;
		width: 80px;
		height: 80px;
		flex-shrink: 0;
	}

	.goods-image2 {
		border-radius: 4px;
		width: 80px;
		height: 80px;
		margin-right: 10px;
		flex-shrink: 0;
	}

	.order-right-view {
		margin-left: 10px;
		flex-grow: 1;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.order-name-price-v {
		display: flex;
		justify-content: space-between;
		align-items: center;
		width: 100%;
	}
	
	.line {
		background-color: #EFEFEF;
		width: 1px;
		height: 15px;
		margin-left: 5px;
		margin-right: 5px;
	}

	.goods-name {
		color: #000000;
		font-size: 15px;
		font-weight: 500;
	}

	.goods-price-v {
		margin-left: 10px;
		flex-shrink: 0;
	}

	.goods-price {
		color: #000000;
		font-size: 16px;
		font-weight: 500;
	}

	.goods-price2 {
		color: #000000;
		font-size: 13px;
		font-weight: 400;
	}

	.sku-num-view {
		display: flex;
		justify-content: space-between;
		flex-grow: 1;
		margin-top: 10px;

	}

	.sku-view {
		color: #999999;
		font-size: 13px;

		text-align: right;
	}

	.sku-t {
		color: #999999;
		font-size: 13px;
	}

	.bottom-view {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.time-view {
		display: flex;
		align-items: center;
		margin-top: 10px;
		color: #8BC56C;
		font-size: 13px;
		
		background-color: #F6F7F9;
		height: 30px;
		line-height: 30px;
		padding-left: 10px;
		padding-right: 10px;
		border-radius: 4px;
	}

	.time-view ::v-deep .u-count-down__text {
		color: #8BC56C !important;
		font-size: 13px;
		line-height: 30px;
	}

	.btn-view {
		display: flex;
		flex-direction: row-reverse;
		align-items: center;
		flex-shrink: 0;
		flex-wrap: wrap;
		margin-top: 16px;
	}

	.send-btn {
		width: 84px;
		height: 30px;
		border-radius: 2px;
		border: 1px solid #E1E1E1;
		color: #333333;
		font-size: 14px;
		text-align: center;
		line-height: 30px;
		margin-left: 10px;
	}

	.send-btn2 {
		width: 84px;
		height: 30px;
		border-radius: 2px;
		border: 1px solid #8BC56C;
		color: #8BC56C;
		font-size: 14px;
		text-align: center;
		line-height: 30px;
		margin-left: 10px;
	}

	.pay-btn {
		width: 84px;
		height: 30px;
		border-radius: 2px;
		color: white;
		background-color: #8BC56C;
		font-size: 14px;
		text-align: center;
		line-height: 30px;
	}

	.order-info-view {
		margin-top: 10px;
		width: calc(100vw - 52px);
		padding: 16px;
		margin-left: 10px;
		background-color: white;
		border-radius: 8px;
	}

	.info-one {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.info-two {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-top: 20px;
	}

	.info-title {
		color: #666666;
		font-size: 15px;
	}

	.sn-view {
		display: flex;
		align-items: center;
	}

	.sn-text {
		font-size: 16px;
		color: #333333;
	}

	.copy-btn {
		color: #8BC56C;
		font-size: 16px;
	}

	.op-view {
		position: fixed;
		bottom: 0;
		left: 0;
		height: 60px;
		display: flex;
		flex-direction: row-reverse;
		align-items: center;
		background-color: white;
		padding-right: 10px;
		width: calc(100vw - 10px);

	}

	.bb-view {
		height: 60px;
	}
	.text90 {
		color: #F70C11;
		font-size: 13px;
	}
	.text91 {
		margin-left: 5px;
		color: #333333;
		font-size: 12px;
	}
	.text92 {
		margin-left: 3px;
		color: #F70C11;
		font-size: 16px;
	}
	
	.finsh-btn {
		width: 84px;
		height: 30px;
		border-radius: 2px;
		color: #A3A3A3;
		background-color: #F6F7F9;
		font-size: 14px;
		text-align: center;
		line-height: 30px;
	}
</style>