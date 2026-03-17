<template>
	<view class="body">
		<view class="gap"></view>
		<view class="section1">
			<view class="fans-v">
				<view class="text1">{{$t('opfans.text1')}}</view>
				<view class="text2">{{fansInfo.account}}</view>
			</view>
			<view class="fans-v">
				<view class="text1">{{$t('opfans.text2')}}</view>
				<input :placeholder="$t('opfans.text5')" v-model="account" style="text-align: right; font-size: 14px;"/>
			</view>
		</view>
		<view class="tip1">{{$t('opfans.text3')}}</view>
		<view class="confrim-btn" @click="confrimClick">{{$t('opfans.text4')}}</view>
	</view>
</template>

<script>
		import request from '@/common/request.js';
	export default {
		data() {
			return {
				account: "",
				fansInfo : {}
			}
		},
		
		onLoad() {
			const eventChannel = this.getOpenerEventChannel();
			const __this = this;
			eventChannel.on('fansInfo', function (data) {
			    __this.fansInfo = data.data;
			})
		},
		methods: {
			confrimClick() {
				if (this.account) {
					let p = "?account=" + this.fansInfo.account + "&parentAccount=" + this.account
					request.editFans({}, p, res => {
							uni.showToast({
								title:this.$t('bankCard.success'),
								icon:"success"
							})
					})
				}
			},
		}
	}
</script>

<style scoped>
.body {
		background-color: #F6F7F9;
		min-height: 100vh;
	}
	.gap {
		height: 10px;
	}
	.section1 {
		background-color: white;
		margin-left: 10px;
		width: calc(100vw - 20px);
		border-radius: 15px;
		overflow: hidden;
	}
	.fans-v {
		display: flex;
		padding: 18px;
		align-items: center;
		justify-content: space-between;
	}
	.text1 {
		color: #333333;
		font-size: 14px;
		font-weight: 500;
	}
	.text2 {
		font-weight: 400;
		color: #999999;
		font-size: 14px;
	}
	.tip1 {
		margin-top: 20px;
		font-size: 14px;
		color: #8BC56C;
		margin-left: 10px;
	}
	.confrim-btn {
		text-align: center;
		line-height: 45px;
		height: 45px;
		width: calc(100vw - 20px);
		margin-left: 10px;
		background-color: #8BC56C;
		border-radius: 2px;
		color: white;
		font-size: 18px;
		font-weight: 700;
		margin-top: 20px;
	}
</style>
