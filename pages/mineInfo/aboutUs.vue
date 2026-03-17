<template>
	<view class="body">
		<view class="gap"></view>
		<view class="img-v">
			<image src="../../static/logo192.png" class="logo-image"></image>
		</view>
		<view class="gap2"></view>
		<view class="item-two">
			<view class="left-text">{{$t('abount.version')}}</view>
			<view class="item-one-right-content">
				<view class="right-text">{{appVersion}}</view>
				<!-- <image  class="arrow-right-image"></image> -->
			</view>
		</view>
		<!-- <view class="item-two" >
			<view class="left-text">{{$t('abount.contactUs')}}</view>
			<view class="item-one-right-content">
				<view class="right-text"></view>
				<image  src="../../static/arrow-right.png" class="arrow-right-image"></image>
			</view>
		</view> -->
		<view class="item-two" @click="toPrivacy">
			<view class="left-text">{{$t('abount.privacy')}}</view>
			<view class="item-one-right-content">
				<view class="right-text"></view>
				<image src="../../static/arrow-right.png" class="arrow-right-image"></image>
			</view>
		</view>

		<view class="bottom-right-text">{{companyInfo.copyright}}</view>
	</view>
</template>

<script>
	import request from '@/common/request.js';
	export default {
		data() {
			return {
				appVersion: "1.0.0",
				companyInfo: {},
			}
		},

		onLoad() {
			const __this = this;
			this.fetchCompanyInfo();
			uni.getSystemInfo({
				success: function(res) {
					__this.appVersion = res.appVersion
					console.log(res.appVersion, res.appVersionCode, 'APP版本号')
				}
			})
		},

		methods: {
			// user_privacy_agreement
			toPrivacy() {
				uni.navigateTo({
					url: "/pages/loginRegist/agreement?agkey=user_privacy_agreement"
				})
			},

			fetchCompanyInfo() {
				request.companyInfo({}, "", res => {
					this.companyInfo = res.data
				})
			},
		}
	}
</script>

<style scoped>
	.body {
		background-color: #F8F8F8;
		min-height: calc(100vh - var(--window-top));
	}

	.gap {
		height: 54px;
	}

	.gap2 {
		height: 83px;
	}

	.img-v {
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.logo-image {
		width: 96px;
		height: 90px;
		border-radius: 8px;
	}

	.left-text {
		font-size: 14px;
		color: #333333;
	}

	.right-text {
		color: #666666;
		font-size: 14px;
	}

	.ava-image {
		height: 60px;
		width: 60px;
		border-radius: 5px;
	}

	.item-one-right-content {
		display: flex;
		align-items: center;
	}

	.arrow-right-image {
		width: 20px;
		height: 20px;
	}

	.item-two {
		height: 50px;
		background-color: white;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding-left: 15px;
		padding-right: 15px;
		border-bottom: 1px solid #F8F8F8;
	}

	.body {
		background-color: #F8F8F8;
		min-height: calc(100vh - var(--window-top));
	}

	.bottom-right-text {
		position: fixed;
		bottom: 34px;
		width: 100vw;
		text-align: center;
		font-size: 14px;
		color: #A3A3A3;
	}
</style>