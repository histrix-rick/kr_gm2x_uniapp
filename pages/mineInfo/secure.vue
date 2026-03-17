<template>
	<view class="body">
		<view class="item-two" @click="editPwdClick">
			<view class="left-text">{{$t('login.changeLoginPwdTitlee33')}}</view>
			<view class="item-one-right-content">
				<view></view>
				<image src="../../static/arrow-right.png" class="arrow-right-image"></image>
			</view>
		</view>
		<view class="item-two" @click="deregistClick">
			<view class="left-text">{{$t('mineinfo.logout')}}</view>
			<view class="item-one-right-content">
				<view></view>
				<image src="../../static/arrow-right.png" class="arrow-right-image"></image>
			</view>
		</view>
		
	</view>
</template>

<script>
	export default {
		data() {
			return {
				
			}
		},
		methods: {
			editPwdClick() {
				uni.navigateTo({
					url: '/pages/loginRegist/forgetPassword?type=changeLoginPwd'
				})
			},
			
			deregistClick() {
				uni.navigateTo({
					url:"/pages/mineInfo/deregister"
				})
			},
		}
	}
</script>

<style scoped>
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

</style>
