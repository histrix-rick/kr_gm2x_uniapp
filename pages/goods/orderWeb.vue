<template>
	<view>
		<view class="toss-pay-view">
			<!-- 支付UI -->
			<div id="payment-method"></div>
			<!-- 用户协议UI -->
			<div id="agreement"></div>
		
			<!-- 支付按钮 -->
		
			<view class="toss-pay-btn" @click="tossPay">支付</view>
		</view>
	</view>
</template>

<script>
	import { loadTossPayments } from "@tosspayments/tosspayments-sdk"
	export default {
		data() {
			return {
				tossWegate:null,
			}
		},
		
		
		onReady() {
			this.payWithToss();
		},
		
		methods: {
			async payWithToss(money) {
			
				const amount = {
					currency: "KRW",
					value: 500000,
				};
				
				const clientKey = "test_gck_docs_Ovk5rk1EwkEbP0W43n07xlzm";
				const customerKey = "tosspayments_" + 1234;
				// const tossPayments = TossPayments(clientKey);
				const tossPayments = await loadTossPayments(clientKey);
				// 会员支付
				const widgets = tossPayments.widgets({
					customerKey,
				});
				// 非会员支付
				// const widgets = tossPayments.widgets({customerKey: TossPayments.ANONYMOUS});
				this.tossWegate = widgets;
				// ------  设置订单的支付金额 ------
				// TODO: 将支付小组件的支付金额初始化为实际支付金额。
				// TODO: 必须在 renderPaymentMethods、renderAgreement 和 requestPayment 方法之前执行。
				await widgets.setAmount(amount);
			
				// ------  渲染支付UI ------
				// @docs https://docs.tosspayments.com/sdk/v2/js#widgetsrenderpaymentmethods
				await widgets.renderPaymentMethods({
					selector: "#payment-method",
					// 想要渲染的支付UI的 variantKey
					// 如果希望创建支付方式和样式不同的多UI，需要签订额外合同。
					// @docs https://docs.tosspayments.com/guides/v2/payment-widget/admin#새로운-결제-ui-추가하기
					variantKey: "DEFAULT",
				});
			
				// ------  渲染用户协议UI ------
				// @docs https://docs.tosspayments.com/reference/widget-sdk#renderagreement선택자-옵션
				await widgets.renderAgreement({
					selector: "#agreement",
					variantKey: "AGREEMENT"
				});
			},
			
			async tossPay() {
				// 在请求支付之前，请将 orderId 和 amount 存储在服务器上。
				// 用于在支付过程中检测是否存在恶意更改支付金额的行为。
				const __this = this;
				// let userinfo = getApp().globalData.userInfo
				await this.tossWegate.requestPayment({
					orderId: __this.generateRandomString(),
					orderName: "Toss T恤等2件商品",
					successUrl: window.location.origin + "/#/pages/goods/paySucesss",
					failUrl: window.location.origin + "/#/pages/goods/payFail",
					customerEmail: "customer123@gmail.com",
					customerName: "lutian",
					customerMobilePhone: "18233333333",
				});
			},
			
			// 生成随机字符串
			generateRandomString() {
				return window.btoa(Math.random()).slice(0, 20);
			}
		}
	}
</script>

<style scoped>
.toss-pay-view {
		padding: 20px;
	}

	.toss-pay-btn {
		margin-top: 20px;
		height: 45px;
		border-radius: 2px;
		line-height: 45px;
		width: 300px;
		background-color: #8BC56C;
		color: white;
		text-align: center;
		font-size: 18;
		font-weight: bold;
	}
</style>
