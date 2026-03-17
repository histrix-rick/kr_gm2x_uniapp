<template>
	<view class="body">
		<image src="../../static/logo192.png" class="login-logo"></image>
		<view class="text1">{{$t('deteleAccount.text1')}}</view>

		<view class="text2">{{$t('deteleAccount.text2')}}</view>
		<view class="text3">{{$t('deteleAccount.text3')}}</view>
		<view class="text3">{{$t('deteleAccount.text4')}}</view>

		<view class="login-v" v-if="!userInfo.id">
			<view class="input-view">
				<image src="../../static/login_pre.png" class="input-pre-image"></image>
				<input v-model="accountName" :placeholder="$t('login.accountInputPlaceholder')" class="account-input" />
			</view>
			<view class="input-view2">
				<image src="../../static/pwd_pre.png" class="input-pre-image"></image>
				<input v-model="accountPwd" :password="!showPwd" :placeholder="$t('login.passwordInputPlaceholder')"
					class="account-input" />
				<image :src=" showPwd ? '../../static/eye_open.png' : '../../static/eye.png'" class="input-sub-image"
					@click="showOrHiddenPwd"></image>
			</view>
		</view>
		<view v-if="!userInfo.id" class="login-btn" @click="loginClick">{{$t('login.login')}}</view>
		
		<view v-if="userInfo.id"  class="delete-v">
			 <image class="ava-image" :src="userInfo.headUrl ? userInfo.headUrl : '../../static/pic_p.png'" mode="aspectFill"></image>
			 <view class="user-name">{{userInfo.account}}</view>
			 <view  class="delete-btn" @click="deletClick">{{$t('deteleAccount.text6')}}</view>
			 
		</view>

	</view>
</template>

<script>
	import request from '@/common/request.js';
	export default {
		data() {
			return {
				accountName: "",
				accountPwd: "",
				showPwd: false,
				userInfo: {},
			}
		},
		methods: {
			showOrHiddenPwd() {
				this.showPwd = !this.showPwd;
			},

			loginClick() {
				if (!this.accountName) {
					uni.showToast({
						title: this.$t('login.noAccountTip'),
						icon: 'none'
					});
					return;
				}
				if (!this.accountPwd) {
					uni.showToast({
						title: this.$t('login.nopwdTip'),
						icon: 'none'
					});
					return;
				}


				const params = '?account=' + this.accountName + "&password=" + this.accountPwd +
					'&clientId=428a8310cd442757ae699df5d894f051';

				request.pwdLogin({}, params, res => {
					
					getApp().globalData.token = res.data.access_token;
					getApp().globalData.clientId = res.data.client_id


					request.userInfo({}, "", res2 => {
						this.userInfo = res2.data
					})



				}, error => {

				})
			},
			
			deletClick() {
				const __this = this;
				uni.showModal({
				    content: this.$t('deteleAccount.text7'),
				    confirmColor: '#F70C11',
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
						icon:'success'
					})
				})
			},
		}
	}
</script>

<style scoped>
	.body {
		display: flex;
		align-items: center;
		flex-direction: column;
	}

	.login-logo {
		width: 90px;
		height: 90px;
		margin-top: 10px;
	}

	.text1 {
		padding: 10px;
		margin-top: 20px;
		font-size: 17px;
		font-weight: bold;
		color: red;
	}

	.text2 {
		width: 100vw;
		margin-top: 20px;
		color: black;
		font-size: 17px;
		font-weight: bold;
		margin-left: 10px;
	}

	.text3 {
		width: 100vw;
		margin-top: 10px;
		color: black;
		font-size: 14px;
		margin-left: 20px;

	}

	.login-v {
		width: 100vw;

	}

	.input-pre-image {
		width: 24px;
		height: 24px;
	}

	.input-sub-image {
		width: 24px;
		height: 24px;
		margin-left: 10px;
		margin-right: 10px;
	}

	.account-input {
		margin-left: 15px;
		height: 30px;
		flex-grow: 1;
		font-size: 16px;
		border: 1px;
	}

	.input-view {

		margin-left: 15px;
		margin-top: 40px;
		display: flex;
		align-items: center;
		margin-right: 15px;
		height: 60px;
		border-bottom: 1px solid #eeeeee;
	}

	.input-view2 {
		margin-top: 15px;

		margin-left: 15px;
		display: flex;
		align-items: center;
		margin-right: 15px;
		height: 50px;
		border-bottom: 1px solid #eeeeee;
	}

	.login-btn {

		width: 305px;
		height: 45px;
		border-radius: 22.5px;
		height: 45px;
		line-height: 45px;
		text-align: center;
		font-size: 16px;
		color: #FFFFFF;
		background-color: #8BC56C;
		margin-top: 20px;
	}
	
	
	.delete-v {
		margin-top: 30px;
		width: 100vw;
		display: flex;
		flex-direction: column;
		align-items: center;
	}
	.ava-image {
		background-color: white;
	    height: 60px;
	    width: 60px;
	    border-radius: 5px;
	}
	.user-name {
		margin-top: 20px;
		font-size: 15px;
	}
	
	.delete-btn {
		width: 305px;
		height: 45px;
		border-radius: 22.5px;
		height: 45px;
		line-height: 45px;
		text-align: center;
		font-size: 16px;
		color: #FFFFFF;
		background-color: #F70C11;
		margin-top: 20px;
	}
</style>