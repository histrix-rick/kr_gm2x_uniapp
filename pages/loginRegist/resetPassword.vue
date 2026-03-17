<template>	
	<view class="body">
		<image src="../../static/logo192.png" class="login-logo"></image>
		<view class="login-content-view">
			<view class="login-type-view">
				<view class="login-type-selected-content">
					<view class="login-type-selected"> {{ type == 'changeLoginPwd' ? $t('login.changeLoginPwdTitle') : $t('login.resetPwdTitle')}}</view>
					<view class="selected-label"></view>
				</view>
	
				<view class="login-type-unselected-content">
				</view>
			</view>
	
			<view class="input-view">
				<image src="../../static/pwd_pre.png" class="input-pre-image"></image>
				<input v-model="pwd" :password="!showPwd"  :maxlength="maxLength" :placeholder="$t('login.passwordInputPlaceholder2')"
					class="account-input" @input="onKeyInput"/>
				<image :src=" showPwd ? '../../static/eye_open.png' : '../../static/eye.png'" class="input-sub-image"
					@click="showOrHiddenPwd"></image>
			</view>
			<view class="input-view2">
				<image src="../../static/pwd_pre.png" class="input-pre-image"></image>
				<input v-model="pwd2" :password="!showPwd" :maxlength="maxLength" :placeholder="$t('login.passwordInputPlaceholder3')"
					class="account-input" @input="onKeyInput"/>
			</view>
	
	
			<view class="login-btn" @click="confirm">{{$t('backcard.confirm333')}}</view>
	
		</view>
	</view>
</template>

<script>
import request from '@/common/request.js';
export default {
	data() {
		return {
			showPwd: false,
			pwd: "",
			pwd2: '',
			type: 'changeLoginPwd',
			maxLength: 20,
			account: '',
			phone: "",
		}
	},
	onLoad(options) {
		this.account = options.account;
		this.type = options.type;
		this.phone = options.phone;
		if (options.type == "changePayPwd") {
			this.maxLength = 6;
			uni.setNavigationBarTitle({
				title: this.$t('login.resetPwdTitle')
			})
		}else {
			uni.setNavigationBarTitle({
				title: this.$t('login.changeLoginPwdTitle')
			})
		}
	},


	methods: {
		//显示隐藏密码
		showOrHiddenPwd() {
			this.showPwd = !this.showPwd;
		},

		isNumber(value) {
			const patrn = /^[-+]?\d+(\.\d+)?$/;
			return patrn.test(value);
		},

		confirm() {
			if (!this.pwd || !this.pwd2) {
				uni.showToast({ title: this.$t('login.passwordInputPlaceholder4'), icon: 'none' });
				return;
			}
			if (this.pwd != this.pwd2) {
				uni.showToast({ title: this.$t('login.passwordNotSame'), icon: 'none' });
				return;
			}
			if (this.type == "changePayPwd" && (!this.isNumber(this.pwd) || this.pwd.length != 6)) {
				uni.showToast({ title: this.$t('login.payPasswordOnlySixNumber'), icon: 'none' });
				return;
			}
			const __this = this;
			if (this.type == 'changeLoginPwd') {
				let account = this.account;
				// if (!account) {
				// 	account = getApp().globalData
				// }
				const p = "?account=" + account + "&pwd=" + this.pwd;
				request.changeLoginPassword({}, p, res => {
					uni.showToast({ title:  __this.$t('login.changeSuccess'), icon: "success" })
					setTimeout(function() {
						if ( getApp().globalData.token) {
							uni.navigateBack({
								delta: 3,
							})
						}else {
							uni.reLaunch({
								url:'/pages/loginRegist/login'
							})
						}
						
					}, 1000);
				})

			} else if (this.type == 'changePayPwd') {
			
				const p = "?password=" + this.pwd;
				request.eidtPayPassword({}, p, res => {
					uni.showToast({ title:  __this.$t('login.changeSuccess'), icon: "success" })
					setTimeout(function() {
						uni.navigateBack({
							delta: 2,
						})
						
					}, 1000);
				})
			}

		},

		onKeyInput(e) {
			let value = e.target.value
			if (this.type == 'changePayPwd') {
				if (value && !this.isNumber(value)) {
					uni.showToast({ title: this.$t('login.payPasswordOnlySixNumber'), icon: 'none' });
				}	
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
