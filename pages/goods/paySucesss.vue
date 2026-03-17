<template>
	<view class="body">
		<image src="../../static/pay_ok.png" class="image"></image>
		<view class="text1">{{$t('paySuucess.success')}}</view>
		<view class="btn" @click="toOrderClick">{{$t('paySuucess.checkOrder')}}</view>

		<view class="btn2" @click="back">{{$t('paySuucess.return')}}</view>
	</view>
</template>

<script>
	import request from '@/common/request.js';

	export default {
		data() {
			return {

				type: '',

			}
		},


		onLoad(options) {
			this.type = options.type;
		},



		methods: {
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

	.image {
		width: 100px;
		height: 100px;
		margin-top: 35px;
	}

	.text1 {
		margin-top: 25px;
		font-size: 20px;
		font-weight: bold;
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