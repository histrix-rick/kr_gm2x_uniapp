<template>
	<view class="body">

		<view class="cell-v">
			<view class="input-left">{{$t('transfer.account')}}</view>
			<input class="input" type="text" :placeholder="$t('transfer.accountP')" v-model="account" />
		</view>

		<view class="cell-v2">
			<view class="input-left">{{$t('transfer.money')}}</view>
			<input class="input" :placeholder="$t('transfer.moneyP')" v-model="money" @input="moneyInput" />
		</view>

		<view class="money-v">
			<text
				class="money-text1">{{$t('transfer.balance')}}{{ formatCurrency(walletInfo.balance) }}{{$t('transfer.yuan')}}，<text
					class="money-text2" @click="allClick">{{$t('transfer.allTransfer')}}</text></text>
		</view>

		<view class="login-btn" @click="transferClick">{{$t('transfer.confrim')}}</view>
		<view class="gap-v"></view>

		<view class="history-head-v">
			<view class="head-left"></view>
			<view class="head-text">{{$t('transfer.recitly')}}</view>
		</view>
		<view v-for="(item, index) in historyData" :key="index" class="history-item" >
			<view class="histroy-name">{{ item.userAccount }}</view>
			<view class="history-tra" @click="transferLast(item)">{{$t('transfer.tranferSame')}}</view>
		</view>

		<!-- 确认是否转账 -->
		<u-popup :show="confirmShow" mode="bottom" closeable @close="closeCate">
			<view class="p-title-v">{{$t('transfer.title2')}}</view>
			<view class="p-account-v">{{ account }}{{$t('transfer.account2')}}</view>
			<view class="p-price-v">{{$t('transfer.tranferMoney')}}：{{ money }}</view>

			<view class="tran-confirm" @click="transferConfirmClick">{{$t('transfer.confrim')}}</view>
		</u-popup>

		<!-- 支付-输入密码 -->
		<popupPwd :openPopup.sync="showPwd" @payBalanceEvent="passwrodFinish" @close="closePwd" />

	</view>
</template>

<script>
	import request from '@/common/request.js';
	// import MD5 from '@/common/MD5.js';
	import popupPwd from "@/components/popupPwd.vue";
	// import popupPwdError from "@/components/popupPwdError.vue";
	// import popupBindPhone from '@/components/popupBindPhone.vue';

	export default {
		data() {
			return {
				account: '',
				money: '',
				walletInfo: {},
				confirmShow: false,
				value: "",
				type: 1, //1-余额转账 2-收益转账 3-收益转换成余额

				historyData: [],
				showPwd: false,
				showPayError: false,
				pwdNumObj: {},
				showBindAlert: false,
			}
		},

		components: {
			popupPwd,
			// popupPwdError,
			// popupBindPhone,
		},

		onLoad(options) {
			this.type = options.type;
			// if (this.type == 1) {
			//     uni.setNavigationBarTitle({
			//         title: '余额转账',
			//     });
			//     this.fetchHistroy();
			// } else if (this.type == 2) {
			//     uni.setNavigationBarTitle({
			//         title: '收益转账',
			//     });
			//     this.fetchHistroy();
			// } else if (this.type == 3) {
			//     uni.setNavigationBarTitle({
			//         title: '收益转为余额',
			//     });
			// }
			this.fetchWalletInfo();
			this.fetchHistroy();

		},

		methods: {

			moneyInput(e) {
				let value = e.detail.value;
				if (value && value.length > 0) {
					value = value.replace(/,/g, '');
					this.money = this.formatCurrency(value)
				} else {
					this.money = ''
				}

			},

			formatCurrency(number) {
				if (typeof number !== 'number') {
					number = parseFloat(number)
				}
				if (number == 0) {
					return 0
				}
			// 	const formattedNum = new Intl.NumberFormat('en-US', {
				
			// 	}).format(number)
			
			// 	return formattedNum;
				
					// const formattedNum = new Intl.NumberFormat().format(number);

				const numberStr = number.toFixed(0).replace(/^0+/, '');
				const formatted = numberStr.replace(/\d{1,3}(?=(\d{3})+(\.\d*)?$)/g, '$&,');
				return formatted.replace(/,\d{2}$/, '');
			},

			fetchWalletInfo() {
				request.walletInfo({}, "", res => {
					console.log("钱包信息", res);
					this.walletInfo = res.data;
				})
			},

			fetchHistroy() {
				request.transferRecently({}, "", res => {
					this.historyData = res.data;
				})
			},
			allClick() {

				if (this.type == 1) {
					this.money = this.formatCurrency(this.walletInfo.balance)
				} else if (this.type == 2 || this.type == 3) {
					this.money = this.walletInfo.coupon;
				}
			},

			transferClick() {
				if (this.type == 3) {
					if (this.money) {
						this.showPwd = true;
					}
				} else {
					if (this.account && this.money) {
						this.showPwd = true;
					}
				}


			},

			transferLast(item) {
				console.log(item)
				this.account = item.userAccount;
			},

			transferConfirmClick() {
				this.showPwd = true;
				this.confirmShow = false;
			},

			//密码输入完成
			passwrodFinish(pwd) {
				this.showPwd = false;
				console.log("收到Miami", pwd);
				// let password = MD5.hexMD5(pwd);
				const __this = this;
				if (this.type == 1) {
					let realMoney = this.money.replace(/,/g, '')
					let p = "?amount=" + realMoney + "&type=" + this.type + "&targetAccount=" + this.account +
						"&password=" + pwd;

					request.transfer({}, p, res => {
						uni.showModal({
							title: __this.$t('transfer.tip3'),
							content: __this.$t('transfer.tip4'),
							showCancel: false,
							confirmText: __this.$t('transfer.tip5'),
							success: function(res) {
								if (res.confirm) {
									console.log('用户点击确定');
									uni.navigateBack({
										delta: 2
									})
								}
							}
						});
					}, error => {

						if (error.code == 1001) {
							this.showPayKind = false;
							uni.showModal({
								content: this.$t('payTips.tips1'),
								confirmColor: '#8BC56C',
								success: function(res) {
									if (res.confirm) {
										uni.navigateTo({
											url: "/pages/loginRegist/forgetPassword?type=changePayPwd"
										})

									} else if (res.cancel) {

									}
								}
							});
						}

					})
				}
			},

			//支付失败
			payFail(error) {
				if (error.code == 1001) {
					this.pwdNumObj = {
						usable: false,
						msg: error.msg,
					}
					this.showPayError = true;
				} else if (error.code == 1002) {
					this.pwdNumObj = {
						usable: true,
						msg: error.msg,
					}
					this.showPayError = true;
				} else if (error.code == 1003) {
					this.showPayKind = false;
					this.showBindAlert = true;
				} else if (error.code == 1004) {
					this.showPayKind = false;
					uni.showModal({
						content: this.$t('transfer.tip6'),
						confirmColor: '#8BC56C',
						success: function(res) {
							if (res.confirm) {
								uni.navigateTo({
									url: "../login/forgetPwd?type=changePayPwd&login=1",
								})

							} else if (res.cancel) {

							}
						}
					});
				}

			},

			//重试
			tryPwd() {
				this.showPwd = true;
			},

			//忘记支付密码
			forgetPwd() {
				uni.navigateTo({
					url: "../login/forgetPwd?type=changePayPwd&login=1",
				})
			},

			cancelBindPhone() {
				this.showBindAlert = false;
			},
			confirmBindPhone() {
				this.showBindAlert = false;
				uni.navigateTo({
					url: "../login/bindPhone"
				})
			},

			closeCate() {
				this.confirmShow = false;
			},

			closePwd() {
				this.showPwd = false;
			},
		},
	}
</script>

<style scoped>
	.body {
		padding: 20px 10px;

	}

	.cell-v {
		display: flex;
		height: 40px;
		border-bottom: 1px solid #D6D6D6;
		width: 100%;
	}

	.input-left {
		color: #222222;
		font-size: 14px;
		height: 30px;
		line-height: 30px;
		width: 120px;
		flex-shrink: 0;
	}

	.input {
		font-size: 14px;
		color: #222222;
		flex-grow: 1;
		height: 30px;
	}

	.cell-v2 {
		display: flex;
		height: 40px;
		border-bottom: 1px solid #D6D6D6;
		width: 100%;
		margin-top: 20px;
	}

	.money-v {
		margin-top: 15px;

	}

	.money-text1 {
		font-size: 13px;
		color: #999999;
	}

	.money-text2 {
		font-size: 13px;
		color: #8BC56C;
	}

	.login-btn {
		width: 100%;
		height: 45px;
		border-radius: 8px;
		color: white;
		font-size: 18px;
		margin-top: 20px;
		text-align: center;
		line-height: 45px;
		background-color: #8BC56C;
	}

	.gap-v {
		height: 10px;
		background-color: #FAFAFA;
		margin-top: 20px;
	}

	.history-head-v {
		height: 56px;
		display: flex;
		align-items: center;
	}

	.head-left {
		background: linear-gradient(66deg, #8BC56C 37%, #FFAF5A 68%);
		height: 18px;
		width: 4px;
	}

	.head-text {
		margin-left: 8px;
		color: #222222;
		font-size: 16px;
		font-weight: 500;
	}

	.history-item {
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		border-top: 1px solid #E5E5E5;
	}

	.history-tra {
		background-color: #8BC56C;
		padding: 10px 20px;
		border-radius: 4px;
		color: white;
		font-size: 12px;
	}

	.histroy-name {
		color: #222222;
		font-size: 16px;
		font-weight: 500;
	}

	.van-popup {}

	.p-title-v {
		font-size: 16px;
		color: #1d1d1d;
		letter-spacing: 0;
		height: 50px;
		line-height: 50px;
		text-align: center;
		border-bottom: 1px solid #D6D6D6;

	}

	.p-account-v {
		margin-top: 40px;
		font-size: 16px;
		color: #666666;
		line-height: 1.5;
		text-align: center;
	}

	.p-price-v {
		margin-top: 10px;
		font-size: 16px;
		color: #000000;
		text-align: center;
	}

	.tran-confirm {
		width: 90%;
		height: 45px;
		border-radius: 8px;
		color: white;
		font-size: 18px;
		margin-top: 35px;
		margin-left: 5%;
		background-color: #8BC56C;
		text-align: center;
		line-height: 45px;
		margin-bottom: 20px;
	}

	.overlay-box {
		width: 100%;
		position: fixed;
		z-index: 999;
		top: 0;
		left: 0;
		height: 100%;
		background-color: rgba(0, 0, 0, 0.5);
		transition: all ease-out;

		.overlay {
			position: absolute;
			width: 100%;
			height: 100%;
		}

		.payment {
			.payment-input {
				position: absolute;
				top: 50%;
				left: 50%;
				transform: translate(-50%, -50%);
				width: 325px;
				height: 160px;
				background: #ffffff;
				border-radius: 6px;

				.close {
					position: absolute;
					right: 10px;
					top: 10px;

					.close-image {
						width: 20px;
						height: 20px;
					}
				}

				.payment-title {
					font-size: 16px;
					color: #333333;
					text-align: center;
					margin-top: 26px;
				}

				.van-password-input {
					margin-top: 26px;
				}
			}
		}

		.Payment-error {
			background: #ffffff;
			border-radius: 6px;
			width: 325px;
			height: 158px;
			position: absolute;
			top: 50%;
			left: 50%;
			transform: translate(-50%, -50%);

			.title {
				font-size: 16px;
				color: #333333;
				text-align: center;
				margin-top: 26px;
			}

			.btn-box {
				display: flex;
				margin-top: 34px;

				.btn-box-l {
					background: #ededed;
					width: 115px;
					height: 44px;
					text-align: center;
					line-height: 44px;
					font-size: 16px;
					color: #1d1d1d;
					margin-left: 37px;
					margin-right: 28px;
				}

				.btn-box-c {
					background: #ededed;
					width: 100%;
					height: 44px;
					text-align: center;
					line-height: 44px;
					font-size: 16px;
					color: #1d1d1d;
					margin-left: 37px;
					margin-right: 28px;
				}

				.btn-box-r {
					background: #8BC56C;
					width: 115px;
					height: 44px;
					text-align: center;
					line-height: 44px;
					font-size: 16px;
					color: #ffffff;
				}
			}
		}
	}
</style>