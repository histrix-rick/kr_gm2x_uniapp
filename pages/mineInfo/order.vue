<template>
	<view>
		<u-sticky bgColor="#fff">
			<u-tabs :list="list1" :scrollable="false" lineColor="#8BC56C" :activeStyle="{color:'#8BC56C'}"
				:current="current" @click="tabChange"></u-tabs>
		</u-sticky>
		
		<swiper class="swiper" id="swiper" :style="{ height: scrollHeight }" :current="current" @change="swiperChange" >
			<block v-for="(item,index) in list1" :key="index">
				<swiper-item>
					<view class="search-v">
						<view class="search-left">
							<uni-data-select placement="bottom"  v-model="item.selectedTime" :localdata="item.times" @change="timeChange" :clear="false"></uni-data-select>
						</view>
						<!-- <view class="line"></view>
						<view class="search-right">
							<uni-data-select placement="bottom" v-model="item.selectedType" :localdata="item.typeArray" @change="TypeChange" :clear="false" ></uni-data-select>
						</view> -->
					</view>
					<scroll-view scroll-y class="scroll-vw" :style="{ height: scrollHeight }" @scrolltolower="fetchMore(index)">
						<block v-for="(order, orderIndex) in data[index]" :key="orderIndex">
							<view class="order-item" v-if="order.orderItemList && order.orderItemList.length > 0" @click="toOrderDetailClick(order)">
								<view class="order-item-content" v-if="order.orderItemList.length < 2">
									<image class="goods-image" :src="order.orderItemList[0].goodsImage" mode="aspectFill"></image>
									<view class="order-right-view">
										<view class="order-name-price-v">
											<view class="goods-name">{{order.orderItemList[0].goodsName}}</view>
											<view class="goods-price-v"><text class="goods-price2"></text> <text
													class="goods-price">{{formatCurrency(order.actualAmount)}}{{$t('mine.yuan')}}</text></view>
										</view>
										<view class="sku-view">{{$t('orderlist.gong')}}{{order.orderItemList[0].goodsNum}}{{$t('orderlist.jian')}}</view>
										<view>
										</view>
									</view>
								</view>
								
								<view class="order-item-content" v-else>
									<block v-for="(image, imgIndex) in order.orderItemList" :key="imgIndex" >
										<image class="goods-image2" mode="aspectFill" v-if="imgIndex < 2" :src="image.goodsImage">
											
										</image>
									</block>
									<view class="order-right-view">
										<view class="order-name-price-v">
											<view class="goods-name"></view>
											<view class="goods-price-v"><text class="goods-price2"></text> <text
													class="goods-price">{{formatCurrency(order.actualAmount)}}{{$t('mine.yuan')}}</text></view>
										</view>
										<view class="sku-view">{{$t('orderlist.gong')}}{{order.orderItemList.length}}{{$t('orderlist.jian')}}</view>
										<view>
										</view>
									</view>
								</view>

								<view class="time-view" v-if="order.orderStatus == 1 && order.timeCount">
									<!-- 倒数计时32937944倒数计时3 -->
									<u-count-down :time="order.timeCount" format="HH:mm:ss" @finish="finish"></u-count-down>
									 <text>{{$t('orderlist.afterClose')}}</text>
								</view>
								
								<view class="btn-view">
									<view class="send-btn" v-if="order.orderStatus == 1 " @click.stop="cacenlClick(order.orderSn)">{{$t('orderlist.cancelOrder')}}</view>
									<view class="send-btn" v-if="(order.orderStatus == 3 || order.orderStatus == 4) && order.sendType == 'send'" >{{$t('orderlist.look')}}</view>
									<view class="send-btn2" v-if="order.orderStatus == 3"  @click.stop="confirmOrder(order.orderSn)">{{$t('orderlist.confirmOrder')}}</view>
									<view class="pay-btn" v-if="order.orderStatus == 1 " @click.stop="payCont(order.orderSn)">{{$t('orderlist.pay')}}</view>
									<view class="finsh-btn" v-if="order.orderStatus == 4 ">{{$t('orderlist.finish')}}</view>
									<view class="finsh-btn" v-if="order.orderStatus == 2 ">{{$t('orderlist.orderWaitSend')}}</view>
									<view class="send-btn2" v-if="order.orderStatus == 8 " @click.stop="confirmOfficeOrder(order.orderSn)">{{$t('orderlist.takeOfficeConfirm')}}</view>
								</view>
							</view>
						</block>
						<view class="all-finish" v-if="!data[index].more">{{$t('orderlist.allLoad')}}</view>
					</scroll-view>
				</swiper-item>
			</block>
		</swiper>
		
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
				list1: [{
					name: this.$t('orderlist.orderAll'),
					more: true,
					index: 0,
					orderStatus:"",
					times:[{value: this.$t('orderlist.allTime'),text: this.$t('orderlist.allTime')},{value: this.$t('orderlist.moneth'),text: this.$t('orderlist.moneth')},{value: this.$t('orderlist.halfYear'),text: this.$t('orderlist.halfYear')},{value: this.$t('orderlist.year'),text: this.$t('orderlist.year')}],
					typeArray:[{value: this.$t('orderlist.orderAll'),text: this.$t('orderlist.orderAll')},{value: this.$t('orderlist.orderWaitPay'),text: this.$t('orderlist.orderWaitPay')},{value: this.$t('orderlist.orderWaitSend'),text: this.$t('orderlist.orderWaitSend')},{value: this.$t('orderlist.orderSend'),text: this.$t('orderlist.orderSend')},{value: this.$t('orderlist.orderFinish'),text: this.$t('orderlist.orderFinish')}],
					selectedTime:this.$t('orderlist.allTime'),
					selectedType:this.$t('orderlist.orderAll')
				}, {
					name: this.$t('orderlist.orderWaitPay'),
					more: true,
					index: 0,
					orderStatus:1,
					times:[{value: this.$t('orderlist.allTime'),text: this.$t('orderlist.allTime')},{value: this.$t('orderlist.moneth'),text: this.$t('orderlist.moneth')},{value: this.$t('orderlist.halfYear'),text: this.$t('orderlist.halfYear')},{value: this.$t('orderlist.year'),text: this.$t('orderlist.year')}],
					typeArray:[{value: this.$t('orderlist.orderWaitPay'),text: this.$t('orderlist.orderWaitPay')}],
					selectedTime:this.$t('orderlist.allTime'),
					selectedType:this.$t('orderlist.orderWaitPay')
				}, {
					name: this.$t('orderlist.orderWaitSend'),
					more: true,
					index: 0,
					orderStatus:2,
					times:[{value: this.$t('orderlist.allTime'),text: this.$t('orderlist.allTime')},{value: this.$t('orderlist.moneth'),text: this.$t('orderlist.moneth')},{value: this.$t('orderlist.halfYear'),text: this.$t('orderlist.halfYear')},{value: this.$t('orderlist.year'),text: this.$t('orderlist.year')}],
					selectedTime:this.$t('orderlist.allTime'),
					selectedType:this.$t('orderlist.orderWaitSend')
				}, {
					name: this.$t('orderlist.orderSend'),
					more: true,
					index: 0,
					orderStatus:3,
					times:[{value: this.$t('orderlist.allTime'),text: this.$t('orderlist.allTime')},{value: this.$t('orderlist.moneth'),text: this.$t('orderlist.moneth')},{value: this.$t('orderlist.halfYear'),text: this.$t('orderlist.halfYear')},{value: this.$t('orderlist.year'),text: this.$t('orderlist.year')}],
					selectedTime:this.$t('orderlist.allTime'),
					selectedType:this.$t('orderlist.orderSend')
				}, {
					name: this.$t('orderlist.orderFinish'),
					more: true,
					index: 0,
					orderStatus:4,
					times:[{value: this.$t('orderlist.allTime'),text: this.$t('orderlist.allTime')},{value: this.$t('orderlist.moneth'),text: this.$t('orderlist.moneth')},{value: this.$t('orderlist.halfYear'),text: this.$t('orderlist.halfYear')},{value: this.$t('orderlist.year'),text: this.$t('orderlist.year')}],
					selectedTime:this.$t('orderlist.allTime'),
					selectedType:this.$t('orderlist.orderFinish')
				}],
				current: 0,
				scrollHeight: "",
				data: [[], [], [], [],[]],
				loading: false,
				showPayWay: false,
				showPwd: false,
				orderSN:"",//进行支付的sn
				payWayArray: [],
				
			}
		},
		
		components: {
		    payWayCom,
			popupPwd
		},

		onLoad(options) {
			this.fetchMore(0);
			this.fetchMore(1);
			this.fetchMore(2);
			this.fetchMore(3);
			this.fetchMore(4);
			if (options.index) {
				this.current = options.index;
			}
			
		},
		
		onShow() {
			uni.removeStorage({
				key:"order_detail"
			})	
		},

		onReady() {
			const {
				windowHeight,
				windowBottom
			} = uni.getSystemInfoSync();
			let top = 0;
			const query = uni.createSelectorQuery().in(this);
			query
				.select("#swiper")
				.boundingClientRect((data) => {
					top = data.top
					// console.log("得到布局位置信息" + JSON.stringify(data));
					// console.log("节点离页面顶部的距离为" + top);
				})
				.exec();

			this.scrollHeight = windowHeight - top - windowBottom + "px";
			// console.log("剩余高度" + this.scrollHeight);

		},
		
		onPullDownRefresh() {
			if (this.loading) {
				uni.stopPullDownRefresh()
			}else {
				setTimeout(function() {
					uni.stopPullDownRefresh()
				}, 1000);
				this.list1[this.current].more = true;
				this.list1[this.current].index = 0;
				this.fetchMore(this.current);
			}
			
			
		},

		methods: {
			tabChange(item) {
				this.current = item.index;
			},

			swiperChange(e) {
				this.current = e.detail.current;
			},
			
			fetchMore(index) {
				let item = this.list1[index];
				if (!item.more || this.loading) {
					return
				}
				this.fetchOrderList(index);
			},
			//选择时间
			timeChange(e) {
				this.list1[this.current].more = true;
				this.list1[this.current].index = 0;
				this.fetchMore(this.current)
			},
			
			//选择类型
			TypeChange(e) {	
				//只要全部订单可以选择类型
				if (this.current != 0 ) {
					return
				}
				
				this.list1[this.current].more = true;
				this.list1[this.current].index = 0;
				this.fetchMore(this.current)
			},
			
			fetchOrderList(index) {
				let item = this.list1[index];
				let nextIndex = item.index + 1;
				let type = item.selectedType;
				let time = item.selectedTime;
				let p = "?pageSize=10&pageNum=" + nextIndex;
				let statusCode = this.nameToStatues(type);
				p = p + "&orderStatus=" + statusCode
				let timeP = this.timeStringToParams(time);
				if (timeP) {
					p = p + "&startTime=" + timeP;
				}
						
				request.orderList({}, p, res => {
					this.loading = false
					this.list1[index].index = nextIndex;
					
					res.data.forEach(item => {
						if (item.orderStatus == 1) {
							let timeCamp = new Date(item.expireTime).getTime()
							let now = new Date().getTime();
							let timeCount = timeCamp - now;
							if (timeCount > 0) {
								item.timeCount = timeCount;
							}else {
								item.timeCount = 0;
							}
							
						}
					})
					
				
					if ( res.data.length >= 10) {
						this.list1[index].more = true;
						
					}else {
						this.list1[index].more = false;
					}
					if (nextIndex == 1) {
						this.data[index] = res.data
					}else {
						this.data[index] = this.data[index].concat(res.data)
					}
					this.$forceUpdate()
					// console.log(this.data[index])
				}, e => {
					this.loading = false
				})
			},
			
			
			nameToStatues(name) {
				if (name == this.$t('orderlist.orderWaitPay')) {
					return 1;
				}else if (name == this.$t('orderlist.orderWaitSend')) {
					return 2;
				}else if (name == this.$t('orderlist.orderSend')) {
					return 3;
				}else if (name == this.$t('orderlist.orderFinish')) {
					return 4;
				}
				return ""
			},
			
			timeStringToParams(time) {
				console.log(time);
				let now = new Date().getTime() 
				if (time == this.$t('orderlist.moneth')) {
					now -= 24 * 60 * 60 * 1000 * 30;
					return now
				}else if (time == this.$t('orderlist.halfYear')) {
					now -= 24 * 60 * 60 * 1000 * 30 * 6;
					return now
				}else if (time == this.$t('orderlist.year')) {
					now -= 24 * 60 * 60 * 1000 * 30 * 12;
					return now
				}
				return ""
			},
									
			toOrderDetailClick(item) {
				try {
					uni.setStorageSync('order_detail', item)
				} catch (e) {
				
				}
				uni.navigateTo({
					url:"/pages/mineInfo/orderDetail"
				})
			},
			
			//继续付款
			payCont(sn) {
				this.showPayWay = true;
				this.orderSN = sn;
			},
			
			
			selectedPayWay(e) {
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
				let p = "?orderSn=" + this.orderSN + "&payType=" + type;
				request.easypayInfo({}, p, res => {
					if (res.data) {
						//window.open(res.data);
						// #ifdef APP-PLUS
						plus.runtime.openURL(res.data)
						// #endif
						// #ifdef WEB
						console.log(res.data);
						// window.location.href = res.data;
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
				let p =  "?orderSn=" + this.orderSN + "&password=" + pwd;
				request.balancePayOrder({}, p, res => {
					uni.navigateTo({
						url:"/pages/goods/paySucesss"
					})
					this.refreshAll()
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
			
			refreshAll() {
				this.list1.forEach(item => {
					item.more = true;
					item.index = 0;
				})
				this.fetchMore(0)
				this.fetchMore(1)
				this.fetchMore(2)
				this.fetchMore(3)
				this.fetchMore(4)
			},
			
			//取消订单
			cacenlClick(sn) {
				let p = "?orderSn=" + sn
				const __this = this;
				request.cancelOrder({}, p , res => {
					uni.showToast({
						title:this.$t('bankCard.success'),
						icon:"success"
					})
					setTimeout(function() {
						__this.refreshAll()
					}, 1500);
				})
			},
			
			//确认提货
			confirmOfficeOrder(sn) {
				const __this = this;
				let p = "?orderSn=" + sn
				uni.showModal({
					content: this.$t('orderlist.confirmTakeTips2'),
					confirmText:this.$t('promotion.ok'),
					success: function (res) {
						if (res.confirm) {
							request.confirmOfficeOrder({}, p , res => {
								uni.showToast({
									title:__this.$t('bankCard.success'),
									icon:"success"
								})
								setTimeout(function() {
									__this.refreshAll()
								}, 1500);
							})
						} else if (res.cancel) {
							
						}
					}
				});
			},
			
			//确认收货
			confirmOrder(sn) {
				const __this = this;
				let p = "?orderSn=" + sn
				uni.showModal({
					content: this.$t('orderlist.confirmTakeTips2'),
					confirmText:this.$t('promotion.ok'),
					success: function (res) {
						if (res.confirm) {
							request.confirmOrder({}, p , res => {
								uni.showToast({
									title:__this.$t('bankCard.success'),
									icon:"success"
								})
								setTimeout(function() {
									__this.refreshAll()
								}, 1500);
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
			
			finish(e) {

			},
		}
	}
</script>

<style scoped>
	.search-v {
		display: flex;
		padding-left: 20px;
		padding-right: 20px;
		align-items: center;
		background-color: white;
	}
	.search-left {
		flex: 1;
		margin-top: 10px;
		/* margin-right: 20px; */
		margin-bottom: 10px;
	}
	.search-right {
		flex: 1;
		margin-left: 20px;
	}
	.line {
		background-color: #EFEFEF;
		width: 1px;
		height: 15px;
	}
	.swiper {
		width: 100%;
		background-color: rgb(250, 250, 250);
	}
	
	.scroll-vw {
		width: 100%;
	}

	.gap {
		height: 10px;
		background-color: #E1E1E1;
	}

	.order-item {
		margin-top: 10px;
		padding: 10px;
		background-color: white;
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

	.sku-view {
		color: #999999;
		font-size: 13px;
		flex-grow: 1;
		margin-top: 10px;
		text-align: right;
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
	
	.all-finish {
		height: 50px;
		text-align: center;
		font-size: 14px;
		line-height: 50px;
	}
</style>