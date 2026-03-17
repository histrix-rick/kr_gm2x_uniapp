<template>
	<view class="body">
		<image src="../../static/logo192.png" class="login-logo"></image>
		<view class="login-content-view">
			<view class="login-type-view">
				<view class="login-type-selected-content">
					<view class="login-type-selected">{{title}}</view>
					<view class="selected-label"></view>
				</view>

				<view class="login-type-unselected-content" @click="changeLoginType(2)">
				</view>
			</view>


			<view class="input-view">
				<image src="../../static/phone_pre.png" class="input-pre-image"></image>
				<input v-model="phone" :disabled="disab" :placeholder="$t('login.phoneInputPlaceholder')"
					class="account-input" />
			</view>

			<view class="input-view2">
				<image src="../../static/sms_pre.png" class="input-pre-image" mode="aspectFit"></image>
				<input v-model="code" :placeholder="$t('login.smsCodeInputPlaceholder')" class="account-input" />
				<view class="sms-btn" @click="getCodeClick" v-if="!timerHandler">{{$t('login.getSmsCode')}}</view>
				<view class="sms-btn" v-else>{{ countTime }}</view>
			</view>


			<view class="login-btn" @click="confirmClick">{{$t('backcard.confirm333')}}</view>

		</view>
	</view>
</template>

<script>
	import request from '@/common/request.js';
	export default {
		data() {
			return {
				timerHandler: null,
				countTime: 60,
				phone: '',
				code: '',
				type: 'changeLoginPwd',
				disab: false,
				title: this.$t('login.changePwdTitle'),
			}
		},
		onLoad(options) {
			this.type = options.type;
			console.log(getApp().globalData.userInfo);
			if (getApp().globalData.userInfo && getApp().globalData.userInfo.phone) {
				this.phone = getApp().globalData.userInfo.phone;
				this.disab = true;
			}
		},
		
		onReady() {
			console.log(this.type);
				if (this.type == "changeLoginPwd") {
					this.title = this.$t('login.changeLoginPwdTitlee33')
				}else if(this.type == "changePayPwd") {
					this.title = this.$t('login.changePayPwdTitle')
				}
				uni.setNavigationBarTitle({
					title:this.title,
				})
		},

		onUnload() {
			if (this.timerHandler) {
				clearInterval(this.timerHandler);
				this.timerHandler = null;
			}
		},

		methods: {

			//获取验证码
			getCodeClick() {
				if (this.phone) {
					const _this = this;
					let p = ""
					if (this.type == 'changeLoginPwd') {
						p = "?phone=" + this.phone + "&smsType=CHANGE_PASSWORD";
					} else if (this.type == 'changePayPwd') {
						p = "?phone=" + this.phone + "&smsType=CHANGE_PAY_PASSWORD";
					}

					request.getSmsCode({}, p, res => {
						_this.countTime = 60;
						this.timerHandler = setInterval(function() {
							_this.countTime = _this.countTime - 1
							if (_this.countTime == 0) {
								clearInterval(_this.timerHandler);
								_this.timerHandler = null;
							}
						}, 1000);
					})
				} else {
					uni.showToast({
						title: this.$t('login.noPhoneTip'),
						icon: 'none'
					});
				}
			},

			//确定
			confirmClick() {
				if (!this.phone) {
					uni.showToast({
						title: this.$t('login.noPhoneTip'),
						icon: 'none'
					});
					return;
				}
				if (!this.code) {
					uni.showToast({
						title: this.$t('login.noSmsCodeTip'),
						icon: 'none'
					});
					return;
				}

				const p = "?phone=" + this.phone + "&code=" + this.code;
				if (this.type == 'changeLoginPwd') {
					request.changePasswordAccountList({}, p, res => {
						let userList = res.data;
						uni.navigateTo({
							url: 'passwordAccount?type=' + this.type ,
							success: function(res) {
								res.eventChannel.emit('acceptDataFromOpenerPage', {
									data: userList
								})
							}
						})
					})

				} else if (this.type == 'changePayPwd') {
					request.payPwdReady({}, "?code=" + this.code, res => {
						uni.navigateTo({
							url:'/pages/loginRegist/resetPassword?type=' + this.type
						})
					})
					
				}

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

	.login-content-view {
		height: 420px;
		width: 335px;
		background-image: url('/static/login_card_back.png');
		margin-top: 40px;
		background-size: cover;
		/* 背景图片覆盖整个元素区域 */
		background-repeat: no-repeat;
		/* 背景图片不重复 */
		background-position: center;
		/* 背景图片居中 */
		background-color: #F9F9F9;
		border-radius: 14px;
		/* box-shadow: 2px 2px 5px #33333310; */
		box-shadow: 0px 5px 5px rgba(0, 0, 0, 0.1),
			5px 5px 5px rgba(0, 0, 0, 0.1),
			5px 5px 5px rgba(0, 0, 0, 0.05);
	}

	.login-type-view {
		display: flex;
		width: 100%;
		height: 40px;
		align-items: center;
		flex-direction: row;
		justify-content: space-between;
	}

	.login-type-unselected-content {
		margin-top: 10px;
		flex: 1;
		display: flex;
		align-items: center;
		flex-direction: column;
	}

	.login-type-unselected {
		color: #333333;
		font-size: 18px;
		margin-top: 25px;
		text-align: center;
	}

	.unselected-label {
		background-color: transparent;
		width: 36px;
		height: 4px;
		margin-top: 8px;
	}

	.login-type-selected-content {
		margin-top: 10px;
		flex: 1;
		display: flex;
		align-items: center;
		flex-direction: column;
	}

	.login-type-selected {
		width: 100%;
		color: #8BC56C;
		font-size: 18px;
		margin-top: 25px;
		text-align: center;

	}

	.selected-label {
		background-color: #8BC56C;
		width: 36px;
		height: 4px;
		margin-top: 8px;
	}

	.input-view {
		width: 305px;
		margin-left: 15px;
		margin-top: 40px;
		display: flex;
		align-items: center;
		margin-right: 15px;
		height: 60px;
		border-bottom: 1px solid #F9F9F9;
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
	}

	.input-view2 {
		margin-top: 15px;
		width: 305px;
		margin-left: 15px;
		display: flex;
		align-items: center;
		margin-right: 15px;
		height: 50px;
		border-bottom: 1px solid #F9F9F9;
	}

	.sms-btn {
		margin-left: 10px;
		margin-right: 10px;
		font-size: 16px;
		color: #346AFF;
		flex-shrink: 0;
	}

	.login-btn {
		margin-left: 15px;
		width: 305px;
		height: 45px;
		border-radius: 22.5px;
		height: 45px;
		line-height: 45px;
		text-align: center;
		font-size: 16px;
		color: #FFFFFF;
		background-color: #8BC56C;
		margin-top: 40px;
	}
</style>