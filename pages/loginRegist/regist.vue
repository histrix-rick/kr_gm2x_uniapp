<template>
	<view class="body">
		<image src="../../static/logo192.png" class="login-logo"></image>
		<view class="login-content-view">
			<view class="login-type-view">
				<view class="login-type-selected-content">
					<view class="login-type-selected">{{$t("login.pleaseInputMemberInfo")}}</view>
					<!-- <view class="selected-label"></view> -->
				</view>
				<view class="login-type-unselected-content">

				</view>
			</view>

			<view class="input-view">
				<image src="../../static/login_pre.png" class="input-pre-image"></image>
				<input v-model="accountName" :placeholder="$t('login.accountInputPlaceholder')" class="account-input" />
			</view>
			<view class="input-view2">
				<image src="../../static/nickname_pre.png" class="input-pre-image"></image>
				<input v-model="nikeName" :placeholder="$t('login.accountInputNickNameP')" class="account-input" />
			</view>



			<view class="input-view2">
				<image src="../../static/phone_pre.png" class="input-pre-image"></image>
				<input v-model="phone" :placeholder="$t('login.phoneInputPlaceholder')" class="account-input" @input="phoneInput" />
			</view>

			<view class="input-view2">
				<image src="../../static/sms_pre.png" class="input-pre-image" mode="aspectFit"></image>
				<input v-model="smsCode" :placeholder="$t('login.smsCodeInputPlaceholder')" class="account-input" />
				<view class="sms-btn" @click="getCodeClick" v-if="!timerHandler">{{$t('login.getSmsCode')}}</view>
				<view class="sms-btn" v-else>{{ countTime }}</view>
			</view>

			<view class="input-view2">
				<image src="../../static/pwd_pre.png" class="input-pre-image"></image>
				<input v-model="accountPwd" :password="!showPwd" :placeholder="$t('login.passwordInputPlaceholder')"
					class="account-input" />
				<image :src=" showPwd ? '../../static/eye_open.png' : '../../static/eye.png'" class="input-sub-image"
					@click="showOrHiddenPwd"></image>
			</view>

			<view class="input-view2">
				<image src="../../static/code_pre.png" class="input-pre-image"></image>
				<input v-model="code" :placeholder="$t('login.inviteCodePlaceholder')" class="account-input" :disabled="isInvite"/>
			</view>

			<checkbox-group @change="priviteChange">
				<view class="agrre-view">

					<checkbox value="privite" :checked="fourcePrivCheck"></checkbox>
					<view>
						<view @click="toPriviteClick" class="text1">{{$t('login.readAndAgree')}}<span
								class="text2">《{{$t('login.userPrivite')}}》</span></view>
						<view class="text3">{{$t('login.userPirveteTips')}}</view>
					</view>

				</view>
			</checkbox-group>

			<!-- <view class="term-view">
				<checkbox-group @change="priviteChange2">
				<view class="term-view-item">
					<checkbox value="age" :checked="foureceAgeCheck"></checkbox>
					<view class="text4">{{$t('login.forceAge')}}</view>
				</view>
				
				<view class="term-view-item2">
					<checkbox value="eshop" :checked="fourceEShopTermCheck"></checkbox>
					<view class="text4">{{$t('login.foreceETerm')}}</view>
					<image src="../../static/arrow-right.png" class="arrow"></image>
				</view>
				
				<view class="term-view-item2">
					<checkbox value="info1" :checked="fourceUseInfoCheck"></checkbox>
					<view class="text4">{{$t('login.foreceCollectingInformation')}}</view>
					<image src="../../static/arrow-right.png" class="arrow"></image>
				</view>
				
				<view class="term-view-item2">
					<checkbox value="info2" :checked="fourceOfferInfoCheck"></checkbox>
					<view class="text4">{{$t('login.foreceOfferInformation')}}</view>
					<image src="../../static/arrow-right.png" class="arrow"></image>
				</view>
				
				<view class="term-view-item2">
					<checkbox value="info3" :checked="opInfoForSaleCheck"></checkbox>
					<view class="text4">{{$t('login.optionalUseInformation')}}</view>
					<image src="../../static/arrow-right.png" class="arrow"></image>
				</view>
				
				<view class="term-view-item2">
					<checkbox value="allad" :checked="opAllAdCheck" ></checkbox>
					<view class="text4">{{$t('login.optionalAppectAdInforomation')}}</view>
					<image src="../../static/arrow-right.png" class="arrow"></image>
				</view>
				</checkbox-group>
				
				
				<checkbox-group @change="checkboxChange">
					<view class="term-view-item3">
						<checkbox value="emailad" :checked="opEmailAdCheck" ></checkbox>
						<view class="text4">{{$t('login.optionalAppectAdInforomationEmail')}}</view>
					</view>

					<view class="term-view-item3">
						<checkbox value="smsAd" :checked="opSmsAdCheck" ></checkbox>
						<view class="text4">{{$t('login.optionalAppectAdInforomationSNS')}}</view>
					</view>
					
					<view class="term-view-item3">
						<checkbox value="snsAd" :checked="opSnsAdCheck" ></checkbox>
						<view class="text4">{{$t('login.optionalAppectAdInforomationPush')}}</view>
					</view>
				</checkbox-group>
				
			</view> -->
			<view class="login-btn" @click="registClick">{{$t('login.aggreeAndRegist')}}</view>
		</view>
		<!--  #ifdef  WEB -->
			<view class="down-view" @click.stop="downClick">
				<view class="down-image-v">
					<image src="../../static/logo_20.png" class="down-image"></image>
				</view>
				<view class="down-text">{{$t('share.goDownloads')}}</view>
			</view>
		<!--  #endif -->
		
	</view>
</template>

<script>
	import request from '@/common/request.js';

	export default {
		data() {
			return {

				nikeName: '',
				accountName: '',
				accountPwd: '',
				phone: '',
				code: '',
				smsCode: '',
				showPwd: false,

				timerHandler: null,
				countTime: 60,
				fourcePrivCheck: false, //用户隐私协议,
				foureceAgeCheck: false, //年龄
				fourceEShopTermCheck: false, //电子金融条款
				fourceUseInfoCheck: false, //收集个人信息
				fourceOfferInfoCheck: false, //提供个人信息
				opInfoForSaleCheck: false, //营销使用个人信息
				opAllAdCheck: false, //接收广告
				opEmailAdCheck: false, //email 广告
				opSmsAdCheck: false, //sms广告
				opSnsAdCheck: false, //应用广告



				tipsTitle: this.$t('login.smsErrorTipTitle'),
				tipsContent: this.$t('login.smsErrorTipContent'),
				isInvite: false,
			}
		},

		onUnload() {
			if (this.timerHandler) {
				clearInterval(this.timerHandler);
				this.timerHandler = null;
			}
		},

		onLoad(options) {
			if (options.shareCode) {
				this.code = options.shareCode;
				this.isInvite = true;
			}

		},


		methods: {

			toPriviteClick() {
				// plus.share.sendWithSystem({
				// 	content:"12222"
				// })
				
				// #ifdef APP-PLUS
				plus.runtime.openURL(
					"https://sites.google.com/view/gm2xpp/%E9%A6%96%E9%A1%B5") // plus.runtime.openWeb(href);
				// #endif

				// #ifdef H5
				window.open("https://sites.google.com/view/gm2xpp/%E9%A6%96%E9%A1%B5")
				// #endif


			},
			
			phoneInput(e) {
				console.log(e.detail.value)
				this.phone = e.detail.value.replace(/\D/g, '');
			},

			priviteChange(e) {
				const values = e.detail.value;
				if (values.includes('privite')) {
					this.fourcePrivCheck = true
				} else {
					this.fourcePrivCheck = false
				}
			},

			priviteChange2(e) {

				const values = e.detail.value;
				if (values.includes('allad')) {
					this.opEmailAdCheck = true;
					this.opSnsAdCheck = true;
					this.opSmsAdCheck = true;
				} else {
					this.opEmailAdCheck = false;
					this.opSnsAdCheck = false;
					this.opSmsAdCheck = false;
				}
				if (values.includes('age')) {
					this.foureceAgeCheck = true
				} else {
					this.foureceAgeCheck = false
				}
				if (values.includes('eshop')) {
					this.fourceEShopTermCheck = true
				} else {
					this.fourceEShopTermCheck = false
				}
				if (values.includes('info1')) {
					this.fourceUseInfoCheck = true
				} else {
					this.fourceUseInfoCheck = false
				}
				if (values.includes('info2')) {
					this.fourceOfferInfoCheck = true
				} else {
					this.fourceOfferInfoCheck = false
				}
				if (values.includes('info3')) {
					this.opInfoForSaleCheck = true
				} else {
					this.opInfoForSaleCheck = false
				}

			},

			checkboxChange(e) {
				console.log(e.detail.value);
				const values = e.detail.value;
				if (values.length == 3) {
					this.opAllAdCheck = true
				} else if (values.length == 0) {
					this.opAllAdCheck = false
				}
			},

			//获取验证码
			getCodeClick() {
				if (this.phone) {
					const _this = this;
					let p = "?phone=" + this.phone + "&smsType=REGISTER";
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

			registClick() {

				if (this.nikeName.length < 1) {
					uni.showToast({
						title: this.$t('login.accountInputNickNameP'),
						icon: "none"
					})
					return;
				}

				if (this.accountName.length < 1) {
					uni.showToast({
						title: this.$t('login.noAccountTip'),
						icon: "none"
					})
					return;
				}
				if (this.phone.length < 1) {
					uni.showToast({
						title: this.$t('login.noPhoneTip'),
						icon: "none"
					})
					return;
				}
				if (this.smsCode.length < 1) {
					uni.showToast({
						title: this.$t('login.noSmsCodeTip'),
						icon: "none"
					})
					return;
				}

				if (this.accountPwd.length < 1) {
					uni.showToast({
						title: this.$t('login.nopwdTip'),
						icon: "none"
					})
					return;
				}
				// if (this.code.length < 1) {
				// 	uni.showToast({
				// 		title: this.$t('login.noInviteTip'),
				// 		icon: "none"
				// 	})
				// 	return;
				// }

				// if (!this.fourcePrivCheck || !this.fourceEShopTermCheck|| !this.foureceAgeCheck || !this.fourceUseInfoCheck || !this.fourceOfferInfoCheck) {
				// 	uni.showToast({
				// 		title:this.$t('login.checkedTermTip'),
				// 		icon:"none"
				// 	})
				// 	return;
				// }

				if (!this.fourcePrivCheck) {
					uni.showToast({
						title: this.$t('login.checkedTermTip'),
						icon: "none"
					})
					return;
				}

				let pramams = {
					account: this.accountName,
					password: this.accountPwd,
					phone: this.phone,
					inviterAccount: this.code ? this.code : "",
					code: this.smsCode,
					nickname: this.nikeName,

				}
				request.userRegist(pramams, res => {
					// #ifdef WEB
						uni.showToast({
							title: this.$t('login.registSuccess'),
							icon: 'success'
						})
						setTimeout(function() {
							uni.navigateBack()
						}, 1000);
					// #endif
					

					// #ifdef APP
					uni.showToast({
						title: this.$t('login.registSuccess'),
						icon: 'success'
					})
					setTimeout(function() {
						uni.navigateBack()
					}, 1000);
					// #endif


				})
			},
			
			downClick() {
				
				uni.navigateTo({
					url:"/pages/loginRegist/shareDownload"
				})
				
			
				
				// uni.shareWithSystem({
				//   summary: '来特利提买东西',
				//   href: 'https://mall-t.gm2x.com/#/pages/loginRegist/regist',
				//   success(){
				// 	  console.log("success")
				//     // 分享完成，请注意此时不一定是成功分享
				//   },
				//   fail(){
				//     // 分享失败
				// 	 console.log("faile")
				//   }
				// })
			},
		},
	}
</script>

<style scoped>
	.body {
		display: flex;
		align-items: center;
		flex-direction: column;
		padding-bottom: 30px;
	}

	.login-logo {
		width: 90px;
		height: 90px;
		margin-top: 10px;
		margin-bottom: 20px;
	}

	.login-content-view {

		min-height: 300px;
		width: 335px;
		margin-top: 10px;
		background-size: cover;
		;
		/* 背景图片覆盖整个元素区域 */
		background-repeat: no-repeat;
		/* 背景图片不重复 */
		background-position: center;
		/* 背景图片居中 */
		background-color: white;
		border-radius: 14px;
		/* box-shadow: 2px 2px 5px #33333310; */
		box-shadow:
			3px 3px 3px rgba(0, 0, 0, 0.1),
			3px -3px 3px rgba(0, 0, 0, 0.1),
			-3px 3px 3px rgba(0, 0, 0, 0.1);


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
		
		display: flex;
		align-items: center;
		flex-direction: column;
	}

	.login-type-selected {
		margin-left: 10px;
		width: 100%;
		color: #000000;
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
		margin-top: 30px;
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
		margin-bottom: 30px;
	}

	.agrre-view {
		padding: 10px;
		margin-top: 20px;
		display: flex;
	}

	.text1 {
		margin-left: 5px;
		font-size: 16px;
		font-weight: bold;
		color: #333333;
	}

	.text2 {
		color: #346AFF;
	}

	.text3 {
		color: #666666;
		margin-left: 5px;
		font-size: 14px;
		margin-top: 5px;
	}

	.term-view {
		margin-left: 10px;
		margin-right: 10px;
		width: 295px;
		border: 1px solid #EFEFEF;
		padding: 10px;
	}

	.term-view-item {
		display: flex;
		align-items: center;
	}

	.term-view-item2 {
		display: flex;
		align-items: center;
		margin-top: 8px;
	}

	.text4 {
		font-size: 16px;
		color: 333333;
		margin-left: 5px;
	}

	.arrow {
		width: 16px;
		height: 16px;
		margin-left: 10px;
		flex-shrink: 0;
	}

	.term-view-item3 {
		margin-top: 10px;
		margin-left: 40px;
		display: flex;
		align-items: center;
	}

	.sms-btn {
		margin-left: 10px;
		margin-right: 10px;
		font-size: 16px;
		color: #346AFF;
		flex-shrink: 0;
	}
	
	.down-view {
		position: fixed;
		height: 48px;
		display: flex;
		align-items: center;
		justify-content: center;
		padding-left: 15px;
		padding-right: 15px;
		bottom: 10px;
		border-radius: 24px;
		background-color: #8BC56C;
	}
	
	.down-image-v {
		width: 44px;
		height: 22px;
		display: flex;
		justify-content: center;
		background-color: #FFFFFF;
		border-radius: 11px;
		
	}
	
	.down-image{
		width: 20px;
		height: 20px;
	}
	
	.down-text {
		font-size: 15px;
		color: #FFFFFF;
		margin-left: 10px;
	}
</style>