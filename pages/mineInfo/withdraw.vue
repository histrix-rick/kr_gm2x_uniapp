<template>
	<view class="body">
		<view class="bank-card-v2" v-if="bankInfo.id">
			<view class="card-left">
				<image src="../../static/bank_card.png" class="bank-image"></image>
				<view class="bank-name">{{ bankInfo.bankName }}</view>
				<view class="bank-num">{{ bankInfo.bankCardId }}</view>
			</view>
			<view class="change-card-view" @click="changeCardClick">{{$t('withdraw.huanka')}}</view>
		</view>
		<view class="bank-card-v1" @click="toBankCard" v-else>
			<view class="bank-card-v1-text2">{{$t('withdraw.bindCard')}}</view>
			<view class="right-click-v">
				<image src="../../static/arrow-right.png" class="arrow-right-image"></image>
			</view>
		</view>

		<view class="title-text">{{$t('withdraw.money')}}</view>
		<view class="money-v">
			<view class="money-text"></view>
			<input class="money-text2" :placeholder="$t('withdraw.moneyP')" v-model="digit" @input="moneyInput"/>
			<!-- <view class="money-text233">{{digit}}</view> -->
		</view>

		<view class="money-text3" v-if="type == 1">
			<text
				class="money-text4">{{$t("withdraw.balance")}}{{ formatCurrency(info.balance) }}{{$t("withdraw.yuan")}}，<text
					class="money-text5" @click="allTake">{{$t("withdraw.allWithdraw")}}</text></text>
		</view>

		<view class="money-text3" v-else-if="type == 2">
			<text class="money-text4">当前收益{{ info.userMoneyMallget }}{{$t("withdraw.yuan")}}，<text class="money-text5"
					@click="allTake">全部提现</text></text>
		</view>

		<view color="#8BC56C" class="login-btn" @click="commit">{{$t("withdraw.confrim")}}</view>


		<!-- 确认提现 -->
		<u-popup class="van-popup" :show="confirmShow" closeable position="bottom" @close="closeWithdraw">
			<div class="popup-com">
				<div class="popup-header">
					<div class="popup-header-left"></div>
					<div class="popup-header-middle">{{$t("withdraw.confirmPle")}}</div>
					<div class="popup-header-right">
						<i class="iconfont iconguanbi" @click="() => { confirmShow = false }"></i>
					</div>
				</div>
				<div class="popup-body popup-pay-stock">
					<div class="popup-pay-stock-text">
						<div class="confirm-box">
							<h2>{{$t('withdraw.tixian')}}</h2>
							<div class="price">
								{{ digit }}
							</div>
							<div class="line"></div>
							<div class="row">
								<label>{{$t("withdraw.rate")}}</label>
								<span>{{ formatCurrency(withdrawRateMoney) }}</span>
							</div>
							<div class="row">
								<label>{{$t("withdraw.rate2")}}</label>
								<span>{{ withdrawRate }}%</span>
							</div>
							<div class="row">
								<label>{{$t("withdraw.tip555")}}</label>
								
							</div>
						</div>
					</div>
				</div>
				<div class="popup-footer com-btn-contanier">
					<div class="btn" @click="handleConfirm">{{$t("withdraw.confrim")}}</div>
				</div>
			</div>
		</u-popup>

		<u-popup :show="showBankCard" mode="bottom" @close="closeCard" :closeOnClickOverlay="true" :closeable="true">
			<view>
				<view class="cards-title">{{$t("withdraw.chooseBankCard")}}</view>
				<block v-for="(item, index) in bankCards" :key="index">
					<view class="cards-item " @click="selectedCardClick(item)">
						<image src="../../static/bank_card.png" class="bank-image"></image>
						<view class="bank-name">{{ item.bankName }}</view>
						<view class="bank-num">{{ item.bankCardId }}</view>
					</view>
					<view class="line22"></view>
				</block>
				<view class="cards-item2 " @click="toBankCard">
					<view class="card-left">
						<image src="" class="bank-image"></image>
						<view class="bank-name">{{$t("withdraw.addNewCard")}}</view>
					</view>
					<image class="arrow-r" src="../../static/arrow-right.png"></image>
				</view>
				<view class="line33"></view>
			</view>
		</u-popup>


		<!-- 支付-输入密码 -->
		<popupPwd :openPopup.sync="showPwd" @payBalanceEvent="passwrodFinish" @close="closePwd" />

	</view>
</template>

<script>
	import request from '@/common/request.js';
	import popupPwd from "@/components/popupPwd.vue";

	export default {
		data() {
			return {
				info: {},
				digit: '',
				fMDigit:'',
				bankInfo: {},
				showPwd: false,
				showPayError: false,
				pwdNumObj: {},
				showBindAlert: false,
				confirmShow: false,
				withdrawRate: NaN,
				withdrawRateMoney: NaN,
				mineMoney:0,
				bankCards: [],
				showBankCard: false,
			}
		},

		components: {
			popupPwd,
		},
		onLoad(options) {
			this.type = options.type
	
			request.walletInfo({}, "", res => {
				this.info = res.data;
		
			})

			request.withdrawRateInfo({}, "", res => {
			
				this.withdrawRate = res.data.feeRate;
				this.mineMoney = res.data.minAmount ;
			})
			
			
		},

		onShow() {
			this.fetchInfo();
		},

		methods: {
			
			moneyInput(e) {
				let value = e.detail.value;
				if (value && value.length > 0) {
					value = value.replace(/,/g, '');
					this.digit = this.formatCurrency(value) 
				}else {
					this.digit = ''
				}
				
			},
			
			formatCurrency(number) {
				if (typeof number !== 'number') {
					number = parseFloat(number)
				}
				if (number == 0) {
					return 0
				}
			  const numberStr = number.toFixed(0).replace(/^0+/, '');
			  const formatted = numberStr.replace(/\d{1,3}(?=(\d{3})+(\.\d*)?$)/g, '$&,');
			  return formatted.replace(/,\d{2}$/, '');
			},
			

			fetchInfo() {
				request.bankCardInfo({}, "", res => {
					if (res.data.length > 0) {
						this.bankCards = res.data;
						if (!this.bankInfo.id) {
							this.bankInfo = res.data[0];
						}
					} 

				}, fail => {

				})
			},

			toBankCard() {
				this.showBankCard = false;
				uni.navigateTo({
					url: "bankCard",
				})
			},

			allTake() {
				let money = '';
				if (this.type == 1) {
					money = this.info.balance;
				} 
				let intMoney = parseInt(money);

				// if (intMoney % 100 != 0 || intMoney <= 0 || intMoney != money) {
				// 	uni.showToast({
				// 		title: '提现必须整百',
				// 		icon: 'none'
				// 	})
				// 	return;
				// }

				this.digit = this.formatCurrency(intMoney) ;
			},

			commit() {
				// if (!this.digit || this.digit.length < 1) {
				//     return;
				// }

				// let max = this.type == 1 ? this.info.wallet.total : this.info.userMoneyMallget;
				let max = this.info.balance;
				let relaDigit = this.digit.replace(/,/g, '');
				relaDigit = Number(relaDigit)
				

				if (relaDigit === "" || Number(relaDigit) <= 0) {
					this.digit = "";
					uni.showToast({
						title: this.$t('withdraw.tip11'),
						icon: "none"
					})

				} else if (parseInt(max) < parseInt(relaDigit)) {
					uni.showToast({
						title: this.$t('withdraw.tip2'),
						icon: "none"
					})
				} else if (relaDigit % 10000 != 0) {

					uni.showToast({
						title: this.$t('withdraw.tip3'),
						icon: "none"
					})
				} else if (relaDigit < this.mineMoney) {
					uni.showToast({
							title: this.$t('withdraw.tip4') + this.mineMoney,
							icon: "none"
						})
				} else if (this.withdrawRate) {
					this.withdrawRateMoney = this.withdrawRate * 0.01 * relaDigit;
					this.confirmShow = true;
				}

			},

			handleConfirm() {
				this.confirmShow = false;
				setTimeout(() => {
					this.showPwd = true;
				}, 500);

			},

			//密码输入完成
			passwrodFinish(pwd) {
				this.showPwd = false;
				let tips = this.$t('withdraw.withdrawsuccess23')
				let relaDigit = this.digit.replace(/,/g, '');
				let p = "?money=" + relaDigit + "&bankId=" + this.bankInfo.id + "&password=" + pwd;
				request.withdraw({}, p, res => {
					uni.showToast({
						title: tips,
						icon:"success"
					})
					setTimeout(() => {
						uni.navigateBack({
							delta: 2
						});
					}, 1500);
				}, error => {
					if (error.code == 1001) {
					    this.showPayKind = false;
					    uni.showModal({
					        content: this.$t('payTips.tips1'),
					        confirmColor: '#8BC56C',
					        success: function (res) {
					            if (res.confirm) {
					                uni.navigateTo({
					                    url:"/pages/loginRegist/forgetPassword?type=changePayPwd"
					                })
					
					            } else if (res.cancel) {
					
					            }
					        }
					    });
					}
				})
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
						content: this.$t('withdraw.tip20'),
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

			closePwd() {
				this.showPwd = false;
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
			changeCardClick() {
				this.showBankCard = true;
			},
			closeCard() {
				this.showBankCard = false;
			},
			
			selectedCardClick(item) {
				this.bankInfo = item;
				this.showBankCard = false;
			},
			
			onNavigationBarButtonTap(event) {
			    console.log('nav button pressed', event)
				uni.navigateTo({
					url:"/pages/mineInfo/withdrawHistory"
				})
			},
			
			closeWithdraw() {
				this.confirmShow = false;
			},
			
			formatCurrency(number) {
				if (typeof number !== 'number') {
					number = parseFloat(number)
				}
				if (number == 0) {
					return 0
				}
			  const numberStr = number.toFixed(0).replace(/^0+/, '');
			  const formatted = numberStr.replace(/\d{1,3}(?=(\d{3})+(\.\d*)?$)/g, '$&,');
			  return formatted.replace(/,\d{2}$/, '');
			},
		}
	}
</script>

<style scoped lang="scss">
	.body {
		padding: 20px;
	}

	.bank-card-v2 {
		height: 52px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		box-shadow: 0px 0px 10px 0px rgba(0, 0, 0, 0.06);
	}

	.bank-image {
		width: 22px;
		height: 22px;
		margin-left: 13px;
	}

	.bank-name {
		font-size: 15px;
		color: #333333;
		margin-left: 13px;
	}

	.bank-num {
		font-size: 14px;
		color: #333333;
		margin-left: 15px;
	}

	.bank-card-v1 {
		height: 52px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		border-bottom: solid 1px #EEEEEE;
	}

	.bank-card-v1-text {
		display: flex;
		align-items: center;
	}


	.bank-card-v1-text2 {
		font-size: 16px;
		color: #333333;
	}

	.right-click-v {
		display: flex;
		align-items: center;
	}

	.arrow-right-image {
		width: 20px;
		height: 20px;
	}

	.login-btn {
		width: 100%;
		height: 45px;
		border-radius: 8px;
		color: white;
		font-size: 18px;
		margin-top: 40px;
		background-color: #8BC56C;
		border-radius: 27.5px;
		text-align: center;
		line-height: 45px;
	}

	.title-text {
		margin-top: 24px;
		color: #222222;
		font-size: 15px;
	}

	.money-v {
		margin-top: 15px;
		height: 50px;
		display: flex;
		border-bottom: solid 1px #EEEEEE;
		display: flex;
		align-items: center;
	}

	.money-text {
		color: #222222;
		font-size: 33px;
		font-weight: 500;

	}

	.money-text2 {
		font-size: 33px;
		font-weight: 500;
		height: 40px;
		margin-left: 10px;
	}
	
	.money-text233 {
		position: absolute;
		font-size: 33px;
		font-weight: 500;
		height: 40px;
		margin-left: 10px;
		background-color: white;
	}

	.money-text3 {
		margin-top: 21px;
	}

	.money-text4 {
		color: #999999;
		font-size: 13px;
	}

	.money-text5 {
		color: #0073FF;
		font-size: 13px;
	}

	.confirm-box {
		text-align: center;
		padding-top: 20px;

		h2 {
			font-size: 16px;
			color: #333333;
			line-height: 1.5;
			margin-bottom: 10px;
		}

		.price {
			font-size: 26px;
			color: #151515;
			line-height: 20px;
			font-weight: bold;
			margin-bottom: 20px;
		}

		.line {
			border-bottom: 0.5px solid #e4e4e4;
		}

		.row {
			padding-left: 15px;
			padding-right: 15px;
			margin-top: 15px;
			display: flex;
			justify-content: space-between;
			align-items: center;

			label {
				font-size: 14px;
				color: #666666;
			}

			span {
				font-size: 14px;
				color: #333333;
			}
		}
	}

	.popup-com {
		width: 100%;
	}

	.popup-com .popup-header {
		width: 100%;
		height: 50px;
		line-height: 50px;
		border-bottom: 0.5px solid #E4E4E4;
		font-size: 16px;
		display: flex;
		justify-content: space-between;
		position: relative;
	}

	.popup-com .popup-no-border {
		height: 34px;
		border-bottom: none;
	}

	.popup-com .popup-header-left i {
		color: #B2B2B2;
	}

	.popup-com .popup-header-middle {
		color: #1D1D1D;
		position: absolute;
		left: 50%;
		transform: translate(-50%, 0);
	}

	.popup-com .popup-header-right i {
		color: #B2B2B2;
	}

	.popup-com .popup-footer {
		padding: 18px 15px;
	}

	/* 按钮样式 */
	.com-btn-contanier {
		display: flex;
		justify-content: space-between;
	}

	.com-btn-contanier .com-btn {
		flex: auto;
		width: 165px;
		height: 44px;
		line-height: 44px;
		text-align: center;
		font-size: 18px;
		margin-right: 15px;
	}

	.com-btn-contanier .com-btn:last-child {
		margin-right: 0;
	}

	.com-btn-contanier .com-btn-ok {
		background: #8A3E2F;
		color: white;
	}

	.com-btn-contanier .com-btn-red {
		background: #EA2C2C;
		color: white;
	}

	.com-btn-contanier .com-btn-disable {
		background: #EDEDED;
		color: white;
	}

	.com-btn-contanier .com-btn-no {
		background: #EDEDED;
		color: #1D1D1D;
	}


	.text-ellipsis {
		display: block;
		white-space: nowrap;
		text-overflow: ellipsis;
		overflow: hidden;
	}

	.btn {
		margin-top: 158px;
		background: #8BC56C;
		width: 90%;
		height: 44px;
		margin-left: 5%;
		text-align: center;
		color: #ffffff;
		line-height: 44px;
	}

	.card-left {
		display: flex;
		align-items: center;
	}

	.change-card-view {
		margin-right: 13px;
		color: #346AFF;
		font-size: 15px;
	}

	.cards-title {
		height: 70px;
		text-align: center;
		line-height: 70px;
		color: #333333;
		font-size: 14px;
		border-bottom: 1px solid #EFEFEF;
	}

	.cards-item {
		height: 80px;
		display: flex;
		align-items: center;
		padding-left: 10px;
		padding-right: 10px;
	}
	
	.cards-item2 {
		height: 80px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding-left: 10px;
		padding-right: 10px;
	}

	.line22 {
		background-color: #EFEFEF;
		height: 1px;
		margin-left: 20px;
		margin-right: 20px;
		width: calc(100vw - 40px);
	}
	
	.arrow-r {
		margin-right: 13px;
		width: 16px;
		height: 16px;
	}
	
	.line33 {
		background-color: #EFEFEF;
		height: 1px;
		width: 100%;
		margin-bottom: 30px;
	}
</style>