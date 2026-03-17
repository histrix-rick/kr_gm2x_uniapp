<template>
	<view class="body">
		<image src="../../static/logo192.png" class="login-logo"></image>
		<view class="login-content-view" v-if="loginType == 1">
			<view class="login-type-view">
				<view class="login-type-selected-content">
					<view class="login-type-selected">{{$t("login.accountLogin")}}</view>
					<view class="selected-label"></view>
				</view>

				<view class="login-type-unselected-content" @click="changeLoginType(2)">
					<view class="login-type-unselected">{{$t("login.phontLogin")}}</view>
					<view class="unselected-label"></view>
				</view>
			</view>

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

			<view class="forget-text" @click="toSetPwd">{{$t('login.findIDOrPassword')}}</view>
			<view class="login-btn" @click="loginClick">{{$t('login.login')}}</view>
			<view class="join-btn" @click="jionClick">{{$t('login.joinMember')}}</view>
		</view>

		<view class="login-content-view-right" v-if="loginType == 2">
			<view class="login-type-view">
				<view class="login-type-unselected-content" @click="changeLoginType(1)">
					<view class="login-type-unselected">{{$t("login.accountLogin")}}</view>
					<view class="unselected-label"></view>
				</view>

				<view class="login-type-selected-content">
					<view class="login-type-selected">{{$t("login.phontLogin")}}</view>
					<view class="selected-label"></view>
				</view>


			</view>

			<view class="input-view">
				<image src="../../static/phone_pre.png" class="input-pre-image"></image>
				<input v-model="phone" :placeholder="$t('login.phoneInputPlaceholder')" class="account-input" />
			</view>

			<view class="input-view2">
				<image src="../../static/sms_pre.png" class="input-pre-image" mode="aspectFit"></image>
				<input v-model="code" :placeholder="$t('login.smsCodeInputPlaceholder')" class="account-input" />
				<view class="sms-btn" @click="getCodeClick" v-if="!timerHandler">{{$t('login.getSmsCode')}}</view>
				<view class="sms-btn" v-else>{{ countTime }}</view>
			</view>

			<view class="forget-text" @click="showTip">{{$t('login.getSmsCodeError')}}</view>
			<view class="login-btn" @click="loginClick">{{$t('login.login')}}</view>
			<view class="join-btn" @click="jionClick">{{$t('login.joinMember')}}</view>
		</view>

		
	<!-- 	<a id="kakaotalk-sharing-btn" href="javascript:;">
		  <img src="https://developers.kakao.com/assets/img/about/logos/kakaotalksharing/kakaotalk_sharing_btn_medium.png"
		    alt="Kakao Talk sharing button" />
		</a> -->
	</view>


</template>

<script>
	import request from '@/common/request.js';
	export default {
		data() {
			return {
				loginType: 1, //1-密码登录，2-验证码登录
				showPwd: false,
				timerHandler: null,
				countTime: 60,

				accountName: '',
				accountPwd: '',
				phone: '',
				code: '',

				tipsTitle: this.$t('login.smsErrorTipTitle'),
				tipsContent: this.$t('login.smsErrorTipContent'),

			}
		},
		onLoad(options) {
			request.clearCache()
		},

		onUnload() {
			if (this.timerHandler) {
				clearInterval(this.timerHandler);
				this.timerHandler = null;
			}
		},
		
		onReady() {
				// Kakao.Share.createDefaultButton({
				//   container: '#kakaotalk-sharing-btn',
				//   objectType: 'feed',
				//   content: {
				//     title: 'Dessert pictures',
				//     description: 'Americano, bread, cake',
				//     imageUrl:
				//       'https://mud-kage.kakao.com/dn/NTmhS/btqfEUdFAUf/FjKzkZsnoeE4o19klTOVI1/openlink_640x640s.jpg',
				//     link: {
				//       mobileWebUrl: 'https://developers.kakao.com',
				//       webUrl: 'https://developers.kakao.com',
				//     },
				//   },
				//   itemContent:{
				//     profileText: 'Kakao',
				//     profileImageUrl: 'http://k.kakaocdn.net/dn/Q2iNx/btqgeRgV54P/VLdBs9cvyn8BJXB3o7N8UK/kakaolink40_original.png',
				//     titleImageUrl: 'http://k.kakaocdn.net/dn/Q2iNx/btqgeRgV54P/VLdBs9cvyn8BJXB3o7N8UK/kakaolink40_original.png',
				//     titleImageText: 'Cheese cake',
				//     titleImageCategory: 'cake',
				//     items: [
				//       {
				//         item: 'cake1',
				//         itemOp: '1000 won',
				//       },
				//       {
				//         item: 'cake2',
				//         itemOp: '2000 won',
				//       },
				//       {
				//         item: 'cake3',
				//         itemOp: '3000 won',
				//       }
				//     ],
				//     sum: 'Total',
				//     sumOp: '3000 won',
				//   },
				//   social: {
				//     likeCount: 10,
				//     commentCount: 20,
				//     sharedCount: 30,
				//   },
				//   buttons: [
				//     {
				//       title: 'View on Web',
				//       link: {
				//         mobileWebUrl: 'https://developers.kakao.com',
				//         webUrl: 'https://developers.kakao.com',
				//       },
				//     },
				//     {
				//       title: 'View on App',
				//       link: {
				//         mobileWebUrl: 'https://developers.kakao.com',
				//         webUrl: 'https://developers.kakao.com',
				//       },
				//     },
				//   ],
				// });
		},

		methods: {
			//显示隐藏密码
			showOrHiddenPwd() {
				this.showPwd = !this.showPwd;
			},

			//切换登录方式
			changeLoginType(type) {
				this.loginType = type
			},

			//获取验证码
			getCodeClick() {
				if (this.loginType == 2 && this.phone) {
					const _this = this;
					let p = "?phone=" + this.phone + "&smsType=LOGIN";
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

			loginClick() {
				//密码登录
				if (this.loginType == 1) {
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
						try {
							uni.setStorageSync('token', res.data.access_token)
							uni.setStorageSync('clientId', res.data.client_id)

						} catch (e) {

						}
						
						request.userInfo({}, "", res => {
							getApp().globalData.userInfo = res.data;
							uni.setStorage({
								key:"userInfo",
								data:res.data,
								success: function () {
									uni.reLaunch({
										url: '/pages/tabbars/home?fromLogin=1'
									})
								}
							},)
						})

						

					}, error => {

					})


				} else if (this.loginType == 2) {
					//验证码登录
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

					const params = '?phone=' + this.phone + "&code=" + this.code +
						'&clientId=428a8310cd442757ae699df5d894f051';

					request.phoneCodeLogin({}, params, res => {
						
						const userList = res.data;
						uni.navigateTo({
							url: 'loginAccount',
							success: function(res) {
								res.eventChannel.emit('acceptDataFromOpenerPage', {
									data: userList
								})
							}
						})

					}, error => {

					})
				}

			},


			toSetPwd() {
				uni.navigateTo({
					url: "forgetPassword?type=changeLoginPwd",
				})
			},

			showTip() {
				uni.showModal({
					title: this.tipsTitle,
					content: this.tipsContent,
					showCancel: false,
				})
			},

			jionClick() {
				uni.navigateTo({
					url: "regist",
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
	
	.login-content-view-right {
		height: 420px;
		width: 335px;
		background-image: url('/static/login_card_back_right.png');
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
		height: 25px;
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
		font-size: 18px;
		margin-top: 25px;
		text-align: center;
		color: #8BC56C;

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


	.forget-text {
		font-size: 16px;
		color: #346AFF;
		margin-top: 15px;
		margin-left: 20px;
		width: 100%;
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
		margin-top: 20px;
	}

	.join-btn {
		margin-left: 15px;
		width: 305px;
		height: 45px;
		border-radius: 22.5px;
		height: 45px;
		line-height: 45px;
		text-align: center;
		font-size: 16px;
		color: #8BC56C;
		background-color: white;
		margin-top: 20px;
		border: 1px solid #8BC56C;
	}
</style>