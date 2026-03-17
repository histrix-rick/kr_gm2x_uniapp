<template>
	<u-popup :show="openPopup" mode="bottom" closeable @close="close"  :closeOnClickOverlay="true">
		<view class="body-view">
			<view class="p-title-v">{{$t('payKind.choosePayWay')}}</view>
			<view class="cards-item" @click="select('1')">
				<view class="cards-left">
					<image src="../static/oder_pay_wallet.png" class="pay-type-image"></image>
					<view class="pay-way-text1">{{$t('payKind.walletWay')}}</view>
				</view>
				<image src="../static/green_gou.png" class="gou" v-if ="way == '1'"></image>
			</view>
			<view class="line22"></view>
			
			<view class="cards-item" @click="select('2')">
				<view class="cards-left">
					<image src="../static/order_pay_other.png" class="pay-type-image2"></image>
					<view class="pay-way-text1">{{$t('payway.easypay')}}</view>
				</view>
				<image src="../static/green_gou.png" class="gou" v-if = "way == '2'"></image>
			</view>
			<view class="line22"></view>
			<view class="cards-item" @click="select('3')">
				<view class="cards-left">
					<image src="../static/order_pay_other.png" class="pay-type-image2"></image>
					<view class="pay-way-text1">{{$t('payway.epBank')}}</view>
				</view>
				<image src="../static/green_gou.png" class="gou" v-if = "way == '3'"></image>
			</view>
			<view class="line22"></view>
			<view class="cards-item" @click="select('4')">
				<view class="cards-left">
					<image src="../static/order_pay_other.png" class="pay-type-image2"></image>
					<view class="pay-way-text1">{{$t('payway.epVirtual')}}</view>
				</view>
				<image src="../static/green_gou.png" class="gou" v-if = "way == '4'"></image>
			</view>
			<view class="line22"></view>
			<view class="cards-item" @click="select('5')">
				<view class="cards-left">
					<image src="../static/order_pay_other.png" class="pay-type-image2"></image>
					<view class="pay-way-text1">{{$t('payway.epMobile')}}</view>
				</view>
				<image src="../static/green_gou.png" class="gou" v-if = "way == '5'"></image>
			</view>
			<view class="line22"></view>
			<view class="login-btn" @click="confirm">{{$t('payKind.confrim')}}</view>
		</view>
		
		
	</u-popup>
</template>

<script>
	export default {
		props: {
			openPopup: {
			    type: Boolean,
			    default: false,
			},
		},
		name: "payWayCom",
		data() {
			return {
				// payArray: ["钱包支付", "pa支付"],
				way: "",//1钱包 2pay支付
				walletP: this.$t('payKind.walletWay'),
				payP: this.$t('payKind.payWay'),
			};
		},

		watch: {
			openPopup: function(val, oldVal) {
				this.way = '1';
			}
		},

		methods: {
			confirm() {
				this.$emit('selectedPayWay', this.way);
			},
			select(e) {
				this.way = e;
			},
			
			close() {
			
				this.$emit('close', "");
			}
		},
	}
</script>

<style scoped>
	.body-view {
		background-color: white;
	}
	
	.p-title-v {
	    height: 70px;
	    text-align: center;
	    line-height: 70px;
	    color: #333333;
	    font-size: 16px;
		font-weight: bold;
	    border-bottom: 1px solid #EFEFEF;
	
	}
	
	.cards-item {
		height: 80px;
		display: flex;
		align-items: center;
		padding-left: 10px;
		padding-right: 10px;
		justify-content: space-between;
	}
	
	.line22 {
		background-color: #EFEFEF;
		height: 1px;
		margin-left: 20px;
		margin-right: 20px;
		width: calc(100vw - 40px);
	}
	
	.pay-type-image {
		margin-left: 15px;
		width: 24px;
		height: 24px;
	}
	
	.pay-type-image2 {
		margin-left: 15px;
		width: 24px;
		height: 18px;
	}
	
	.cards-left {
		display: flex;
		align-items: center;
	}
	.pay-way-text1 {
		font-size: 16px;
		color: #333333;
		margin-left: 17px;
	}
	.gou {
		width: 16px;
		height: 16px;
		margin-right: 10px;
	}
	
	.login-btn {
		margin-left: 15px;
		width: calc(100vw - 30px);
		height: 45px;
		border-radius: 22.5px;
		height: 45px;
		line-height: 45px;
		text-align: center;
		font-size: 16px;
		color: #FFFFFF;
		background-color: #8BC56C;
		margin-top: 20px;
		margin-bottom: 40px;
	}
</style>