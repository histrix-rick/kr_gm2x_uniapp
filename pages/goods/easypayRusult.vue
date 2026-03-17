<template>
	<view class="body">
		<!-- 加载状态 - 使用CSS动画 -->
		<view v-if="isLoading" class="loading-container">
			<view class="loader"></view>
			<view class="loading-text">{{$t('paySuucess.loading')}}</view>
		</view>


		<!-- 支付成功状态 -->
		<view v-else-if="verifySuccess" class="result-container">
			<image src="../../static/pay_ok.png" class="image"></image>
			<view class="text1">{{$t('paySuucess.success')}}</view>
			<view class="btn" @click="toOrderClick">{{$t('paySuucess.checkOrder')}}</view>
			<view class="btn2" @click="back">{{$t('paySuucess.return')}}</view>
		</view>


		<!-- 支付失败状态 -->
		<view v-else class="result-container">
			<image src="../../static/pay_fail.png" class="image"></image>
			<view class="text1">{{$t('paySuucess.fail')}}</view>
			<view class="btn2" @click="back">{{$t('paySuucess.return')}}</view>
		</view>


	</view>
</template>

<script>
	import request from '@/common/request.js';

	export default {
		data() {
			return {
				type: '',
				orderSn: '', // 订单编号（使用orderSn作为参数名）
				isLoading: true, // 是否显示加载状态
				verifySuccess: false, // 验证是否成功
				requestCount: 0, // 请求次数计数器
				timer: null // 定时器
			}
		},


		onLoad(options) {
			if(options.orderSn){
				this.orderSn = options.orderSn;
				// 开始验证订单支付状态
				this.startVerifyOrder();
			}else{
			    this.isLoading = false;
			    this.verifySuccess = false;
			}
		},



		methods: {
			// 开始验证订单
			startVerifyOrder() {
				if (this.requestCount >= 3) {
					// 超过3次请求，验证失败
					this.isLoading = false;
					this.verifySuccess = false;
					return;
				}

				// 调用验证接口（使用你提供的方法格式）
				this.verifyOrderPay();

				// 增加请求计数
				this.requestCount++;
			},

			// 验证订单支付状态（使用你提供的方法格式）
			verifyOrderPay() {
				// 使用你提供的验证方法格式
				request.verifyOrderPay(null, '?orderSn=' + this.orderSn, res => {
					// 接口调用成功
					if (res.data === true) {
						// 验证成功
						this.isLoading = false;
						this.verifySuccess = true;
						// 清除定时器
						if (this.timer) {
							clearTimeout(this.timer);
						}
					} else {
						// 验证未成功，设置下一次请求
						this.timer = setTimeout(() => {
							this.startVerifyOrder();
						}, 1000);
					}
				}, err => {
					// 接口调用失败
					console.error('验证订单失败', err);
					// 请求失败，设置下一次请求
					this.timer = setTimeout(() => {
						this.startVerifyOrder();
					}, 1000);
				});
			},
			toOrderClick() {
				uni.navigateTo({
					url: "/pages/mineInfo/order?index=0",
				})

			},

			back() {
				uni.reLaunch({
					url: "/pages/tabbars/home"
				})
			},

		},
	}
</script>

<style scoped>
	.body {
		display: flex;
		align-items: center;
		flex-direction: column;
	}

	/* 加载容器 - 改为垂直布局，确保图标和文本居中 */
	.loading-container {
		display: flex;
		justify-content: center;
		align-items: center;
		flex-direction: column;
		/* 新增：垂直排列图标和文本 */
		margin-top: 35px;
	}

	/* CSS加载动画（原有样式不变） */
	.loader {
		width: 48px;
		height: 48px;
		border: 5px solid #f3f3f3;
		border-bottom-color: #8BC56C;
		border-radius: 50%;
		animation: rotation 1s linear infinite;
	}

	/* 新增：加载中文本样式 */
	.loading-text {
		font-size: 16px;
		/* 文本大小，与页面其他文字协调 */
		color: #666666;
		/* 文本颜色，避免过深或过浅 */
		margin-top: 15px;
		/* 与动画图标保持适当间距 */
		text-align: center;
		/* 确保文本居中 */
	}

	/* 旋转动画（原有样式不变） */
	@keyframes rotation {
		0% {
			transform: rotate(0deg);
		}

		100% {
			transform: rotate(360deg);
		}
	}

	/* 确保图片居中显示 */
	.image {
		width: 100px;
		height: 100px;
		margin-top: 35px;
		/* 以下是确保图片居中的关键样式 */
		display: block;
		margin-left: auto;
		margin-right: auto;
	}

	.text1 {
		margin-top: 25px;
		font-size: 20px;
		font-weight: bold;
		text-align: center;
	}

	.btn {
		background-color: #8BC56C;
		color: white;
		font-size: 18px;
		text-align: center;
		line-height: 42px;
		height: 42px;
		width: 176px;
		margin-top: 50px;
		border-radius: 4px;
	}

	.btn2 {
		background-color: white;
		border: 1px solid #8BC56C;
		color: #8BC56C;
		font-size: 18px;
		text-align: center;
		line-height: 42px;
		height: 42px;
		width: 176px;
		margin-top: 20px;
		border-radius: 4px;
	}
</style>