<template>
	<view class="body">
		<!-- <view class="title">{{data.agName}}</view> -->
		<rich-text :nodes="data.agDetails"></rich-text>
		
		<view class="next-btn" @click="deregisterClick">{{$t('deregister.confirm')}}</view>
		<view class="pv"></view>
	</view>
</template>

<script>
	import request from '@/common/request.js';
	export default {
		data() {
			return {
				data: {},
			}
		},
		
		onLoad() {
				this.fetchPrivacy()
		},
		methods: {
			
			fetchPrivacy() {
				request.agreement({}, "?agKey=deregister", res => {
					this.data = res.data
				})
			},
			
			
			
			deregisterClick() {
				const __this = this;
				uni.showModal({
				    content: this.$t('deteleAccount.text7'),
				    confirmColor: '#F70C11',
					confirmText:this.$t('backcard.confirm555'),
				    success: function (res) {
				        if (res.confirm) {
				            __this.delete();
									
				        } else if (res.cancel) {
									
				        }
				    }
				});
			},
			
			delete() {
				request.deleteAccount({}, "", res => {
					uni.showToast({
						title:this.$t('bankCard.success'),
						icon:'success',
					})
					request.clearCache();
					setTimeout(function() {
						uni.reLaunch({
							url:'/pages/loginRegist/login'
						})
					}, 1500);
				})
			},
		}
	}
</script>

<style scoped>
	
	.body {
		padding: 10px;
	}
	
.title {
	color: #3D3D3D;
	font-size: 14px;
	font-weight: 500;
}

.pv {
	width: 1px;
	height: 100px;
}


	.next-btn {
		position: fixed;
		bottom: 46px;
		left: 10px;
		width: calc(100vw - 20px);
		height: 45px;
		text-align: center;
		color: white;
		font-size: 18px;
		line-height: 45px;
		background-color: #8BC56C;
		border-radius: 2px;
	}
</style>
