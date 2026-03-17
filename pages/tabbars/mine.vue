<template>
	<view class="body">
		<view class="section-one" :style="{ height: topSectionHeight }">
			<view :style="{ height: statuesHeight }"></view>
			<view class="nav-view">
				<view class="nav-left-v"></view>
				<view class="nav-title">{{$t('mine.perTitle')}}</view>
				<image src="../../static/mine_seticon.png" class="setimage" @click="editMineInfoClick"></image>
			</view>
			<view class="p-view"></view>
			<view class="personal-view" @click="editMineInfoClick">
				<view class="personal-view2">
					<image class="avatar-img" mode="aspectFill"
						:src="userinfo.headUrl ? userinfo.headUrl : '../../static/pic_p.png'"></image>
					<view class="personal-info-view">
						<view class="name-v">
							<view class="name" v-if="userinfo.nickname">{{userinfo.nickname}}
							</view>
							<view class="name" v-else>{{userinfo.account}}
							</view>
							<!-- <image src="../../static/mine-vip-label.png" class="vip-image"></image> -->
						</view>
						<view class="phone">{{userinfo.phone}}</view>
					</view>
				</view>
				<image src="../../static/arrow-right.png" class="arrow-image"></image>
			</view>
		</view>

		<view class="setion-two">
			<view class="item-one" @click="toBalance">
				<!-- <view class="item-one-title">{{$t('mine.money')}}</view> -->
				<image src="../../static/mine_balance.png" class="balance-image"></image>
				<view class="item-detail">{{$t('mine.money')}}({{$t('mine.yuan')}})</view>
				<view class="money">{{ formatCurrency(wallet.balance)}}</view>
			</view>
			<view class="line"></view>
			<view class="item-one" @click="toDiscount">
				<image src="../../static/mine_discount.png" class="balance-image"></image>
				<view class="item-detail">{{$t('mine.gouwujin')}}</view>
				<view class="dicount">{{formatCurrency(wallet.coupon)}}<text class="zhang"></text></view>

			</view>
			<!-- <view class="line"></view>
			<view class="item-one">
				<view class="item-one-title">{{$t('mine.level')}}</view>
				<view class="level">{{userinfo.collectorLevel}}<text class="ji">{{$t('mine.ji')}}</text></view>
				<view class="item-detail">{{$t('mine.checkDetail')}}</view>
			</view> -->
		</view>

		<view class="setion-three">
			<!-- <view class="setion-three-left">
				<view class="setion-three-left-top">
					<view class="invite-title">{{$t('mine.inviteCode')}}</view>
					<view class="invite-code">{{userinfo.account}}</view>
				</view>
				<view class="code-detai">{{$t('mine.inviteCodeDetail')}}</view>
			</view> -->
			<view class="setion-three-left-top">
				<view class="invite-title">{{$t('mine.inviteCode')}}</view>
				<view class="invite-code">{{userinfo.account}}</view>
			</view>
			<view class="setion-three-right-top">
				<view class="invite-btn" @click="shareClick">
					{{$t('mine.invite')}}
				</view>
				<view class="invite-btn2" @click="qrCodeClick">{{$t('mine.qrcode')}}</view>
			</view>

		</view>

		<view class="section-four">
			<view class="four-header" @click="toOrder(0)">
				<view class="four-order">{{$t('mine.order')}}</view>
				<view class="order-more-v">
					<view class="four-more">{{$t('mine.more')}}</view>
					<image src="../../static/arrow-right.png" class="arrow-image"></image>
				</view>

			</view>
			<view class="order-item-v">
				<view class="order-item" @click="toOrder(1)">
					<image src="../../static/order_wait_pay.png" class="order-item-image"></image>
					<view class="order-item-text">{{$t('mine.waitPay')}}</view>
					<u-badge type="error" max="99" :value="unpaid" :offset="[-5,10]" :absolute="true"></u-badge>
				</view>
				<view class="order-item" @click="toOrder(2)">
					<image src="../../static/order_wait_send.png" class="order-item-image"></image>
					<view class="order-item-text">{{$t('mine.waitSend')}}</view>
					<u-badge type="error" max="99" :offset="[-5,10]" :absolute="true"></u-badge>
				</view>
				<view class="order-item" @click="toOrder(3)">
					<image src="../../static/order_send.png" class="order-item-image"></image>
					<view class="order-item-text">{{$t('mine.send')}}</view>
					<u-badge type="error" max="99" :offset="[-5,10]" :absolute="true"></u-badge>
				</view>
				<view class="order-item" @click="toOrder(4)">
					<image src="../../static/order_finish.png" class="order-item-image"></image>
					<view class="order-item-text">{{$t('mine.finish')}}</view>
					<u-badge type="error" max="99" :offset="[-5,10]" :absolute="true"></u-badge>
				</view>
			</view>
		</view>

		<!-- 银行卡管理 -->
		<!-- <view class="bank-setion" @click="toBankCard" v-if="!bankCard.id">
			<view class="bank-text">{{$t('mine.bankCard')}}</view>
			<view class="order-more-v">
				<view class="bank-add">{{$t('mine.add')}}</view>
				<image src="../../static/arrow-right.png" class="arrow-image"></image>
			</view>
		</view>
		
		<view class="bank-setion2" @click="toBankCard" v-else>
			<view class="bank-header-view">
				<view class="bank-text">{{$t('mine.bankCard')}}</view>
				<view class="order-more-v">
					<view class="bank-add">{{$t('mine.add2')}}</view>
					<image src="../../static/arrow-right.png" class="arrow-image"></image>
				</view>
			</view>
			<view class="bank-card-v2" >
			    <view class="left-v">
			        <image src="../../static/bank_card.png" class="bank-image"></image>
			        <view class="bank-name">{{ bankCard.bankName }}</view>
			    </view>
			    <view class="right-v">
			        <view class="bank-num">{{ bankCard.bankCardId }}</view>
			        <image src="" class="delete-icon" ></image>
			    </view>
			</view>
			
		</view> -->



		<!-- 活动 -->
		<view class="bank-setion" @click="toPromotion" v-if="showPromotion">
			<view class="bank-text">{{$t('mine.promotion')}}</view>
			<image src="../../static/arrow-right.png" class="arrow-image"></image>
		</view>

		<!-- 附件工作室 -->
		<view class="bank-setion" @click="toOffice">
			<view class="bank-text">{{$t('mine.nearyOffice')}}</view>
			<image src="../../static/arrow-right.png" class="arrow-image"></image>
		</view>

		<!-- 退出登录 -->
		<view class="login-out-btn" @click="loginOutClick">{{$t('mine.loginOut')}}</view>

		<!-- web分享弹框 -->
		<u-popup :show="showSharePop" mode="center" @close="closeShare" :round="8" :closeOnClickOverlay="true"
			:closeable="true">
			<view class="qr-view2">
				<view class="qr-title">{{$t('mine.shareTitle')}}</view>
				<view class="kakao-view" @click="shareToKaKao">
					<image src="../../static/kakaotalk68.png" class="kako-image" />
					<view class="kokao-share-text">Kakao Talk</view>
				</view>
				<view class="qr-copy-view">
					<view class="qr-left-view">{{qrcodeString}}</view>
					<view class="qr-right-view" @click="copyClick">{{$t('mine.shareCopy')}}</view>
				</view>
			</view>
		</u-popup>


		<!-- 二维码弹框 -->
		<!-- <u-popup :show="showQrCodePop" mode="center" @close="closeQrCode" :round="8"
			:closeOnClickOverlay="true" :closeable="true">
			<view class="qr-view">
			
				<view class="qr-code">
					<tki-qrcode ref="qrcode" :val="qrcodeString" :showLoading="false" :iconSize="20"
						icon="../../static/treatea_logo.png" @result="qrResult" />
				</view>
				<view class="save-qr-btn-view">
					<view class="save-qr-btn" @click="saveQrClick">{{$t('mine.saveAblum')}}</view>
				</view>
			</view>
		</u-popup> -->

		<u-popup :show="showQrCodePop" mode="center" @close="closeQrCode" :closeOnClickOverlay="true" :closeable="true">
			<view class="qr-view">
				<image :src="path" mode="widthFix"></image>
				<l-painter isCanvasToTempFilePath @success="path = $event" custom-style="position: fixed; left: 200%"
					css="width: 750rpx; padding-bottom: 40rpx; background: rgb(151, 195, 118);">
					<l-painter-view>
						<l-painter-image :src="userinfo.headUrl ? userinfo.headUrl : '../../static/pic_p.png'"
							css="margin-left: 40rpx; margin-top: 40rpx; width: 120rpx;  height: 120rpx; border-radius: 50%; background-color: white; " />
						<l-painter-text :text="userinfo.nickname ? userinfo.nickname : userinfo.account"
							css="margin-left: 30rpx; margin-top: 60rpx; color: white;font-size: 50rpx;" />
					</l-painter-view>

					<!-- <l-painter-view css="margin-top: 40rpx; padding-left: 20rpx; display: inline-block">
						<l-painter-text text="隔壁老王"
							css="display: block; padding-bottom: 10rpx; color: #fff; font-size: 32rpx; fontWeight: bold" />
						<l-painter-text text="为您挑选了一个好物" css="color: rgba(255,255,255,.7); font-size: 24rpx" />
					</l-painter-view> -->
					<l-painter-view
						css="margin-left: 40rpx; margin-top: 30rpx; padding: 32rpx; box-sizing: border-box; background: #fff; border-radius: 16rpx; width: 670rpx; box-shadow: 0 20rpx 58rpx rgba(0,0,0,.15)">
						<!-- <l-painter-image
							src="https://m.360buyimg.com/babel/jfs/t1/196317/32/13733/288158/60f4ea39E6fb378ed/d69205b1a8ed3c97.jpg"
							css="object-fit: cover; object-position: 50% 50%; width: 606rpx; height: 606rpx; border-radius: 12rpx;" />
						<l-painter-view
							css="margin-top: 32rpx; color: #FF0000; font-weight: bold; font-size: 28rpx; line-height: 1em;">
							<l-painter-text text="￥" css="vertical-align: bottom" />
							<l-painter-text text="39" css="vertical-align: bottom; font-size: 58rpx" />
							<l-painter-text text=".39" css="vertical-align: bottom" />
							<l-painter-text text="￥59.99"
								css="vertical-align: bottom; padding-left: 10rpx; font-weight: normal; text-decoration: line-through; color: #999999" />
						</l-painter-view>
						<l-painter-view css="margin-top: 32rpx; font-size: 26rpx; color: #8c5400">
							<l-painter-text text="自营" css="color: #212121; background: #ffb400;" />
							<l-painter-text text="30天最低价"
								css="margin-left: 16rpx; background: #fff4d9; text-decoration: line-through;" />
							<l-painter-text text="满减优惠" css="margin-left: 16rpx; background: #fff4d9" />
							<l-painter-text text="超高好评" css="margin-left: 16rpx; background: #fff4d9" />
						</l-painter-view> -->
						<l-painter-view css="margin-top: 30rpx;">
							<l-painter-qrcode css="width: 606rpx; height: 606rpx; " :text="qrcodeString">
							</l-painter-qrcode>

						</l-painter-view>

						<l-painter-view
							css="background: #fff; width:180rpx; height:180rpx; position: fixed;top: 450rpx;left: 280rpx; display: flex; align-items: center; justify-content: center;">
							<l-painter-image css=" width: 180rpx; heigh: 180rpx;"
								src="../../static/logo192.png"></l-painter-image>
						</l-painter-view>
					</l-painter-view>
					<l-painter-view
						css="margin-top: 30rpx; display: flex; align-items: center; justify-content: center;">
						<l-painter-text css="color: #fff; font-size:32rpx" :text="$t('shareCodeJionText')"></l-painter-text>
					</l-painter-view>
				</l-painter>

				<view class="save-qr-btn-view">
					<view class="save-qr-btn" @click="saveQrClick">{{$t('mine.saveAblum')}}</view>
				</view>
			</view>
		</u-popup>
	</view>
</template>

<script>
	import request from '@/common/request.js';
	// import tkiQrcode from "@/components/tki-qrcode/tki-qrcode.vue"
	import ENV_CONFIG from '@/common/env.js';

	export default {
		data() {
			return {
				userinfo: {},
				unpaid: 0,
				wallet: {},
				bankCard: {},
				topSectionHeight: "203px",
				statuesHeight: "0px",
				showPromotion: false,
				qrcodeString: "",
				showSharePop: false,
				qrImage: "",
				shareInfo: {},
				showQrCodePop: false,
				path: "",
			}
		},

		components: {
			// tkiQrcode
		},

		onLoad() {
			this.fetchRules();
			this.fetchShareInfo();
		},

		onShow() {
			this.fetchUserInfo();
			this.fetchWalletInfo();
			this.fetchRedPoint();
			// this.fetchBankCards();
		},

		onReady() {
			const {
				statusBarHeight
			} = uni.getSystemInfoSync();
			// let a = uni.getSystemInfoSync();
			// console.log(a);
			this.topSectionHeight = statusBarHeight + 203 + "px"
			this.statuesHeight = statusBarHeight + "px"
		},

		methods: {

			fetchShareInfo() {
				request.shareConfig({}, "", res => {
					if (res.data) {
						this.shareInfo = res.data;
						this.qrcodeString = res.data.registerUrl + "/#/pages/loginRegist/regist?shareCode=" +
							getApp().globalData
							.userInfo.account
					}
				})
			},


			qrCodeClick() {
				const __this = this;
				this.showQrCodePop = true;
				// setTimeout(function() {
				// 	__this.$refs.qrcode._makeCode()
				// }, 500);
			},

			closeQrCode() {
				this.showQrCodePop = false;
			},

			shareClick() {
				// #ifdef APP
				const __this = this;
				uni.shareWithSystem({
					summary: __this.shareInfo.title,
					href: __this.qrcodeString,
				})
				// #endif

				// #ifdef WEB
				this.showSharePop = true;
				// #endif
			},

			closeShare() {
				this.showSharePop = false;
			},

			saveQrClick() {
				// #ifdef APP
				const that = this;
				uni.saveImageToPhotosAlbum({
					filePath: that.path,
					success: function() {
						uni.showToast({
							title: that.$t('mine.qrsavescucess'),
							icon: 'success',
							duration: 2000
						});
					}
				});

				// #endif

				// #ifdef WEB
				var blob = this.base64ToBlob(this.path);
				var downloadLink = document.createElement('a');
				downloadLink.href = URL.createObjectURL(blob);
				downloadLink.download = 'image.png'; // 下载文件名为 image.png
				downloadLink.click();
				URL.revokeObjectURL(downloadLink.href);
				// #endif

			},

			// 将 Base64 数据解析为 Blob 对象
			base64ToBlob(base64data) {
				var arr = base64data.split(',');
				var mime = arr[0].match(/:(.*?);/)[1];
				var bstr = atob(arr[1]);
				var n = bstr.length;
				var u8arr = new Uint8Array(n);

				while (n--) {
					u8arr[n] = bstr.charCodeAt(n);
				}

				return new Blob([u8arr], {
					type: mime
				});
			},

			qrResult(e) {
				this.qrImage = e;
				// console.log(e)
			},



			copyClick() {
				const __this = this;
				uni.setClipboardData({
					data: __this.qrcodeString,
					success: function() {
						uni.showToast({
							title: __this.$t('bankCard.success2'),
							icon: "success"
						})
					}
				});
			},
			fetchUserInfo() {
				request.userInfo({}, "", res => {
					this.userinfo = res.data;
					getApp().globalData.userInfo = res.data;
					uni.setStorage({
						key: "userInfo",
						data: res.data,
					})
				})
			},

			fetchWalletInfo() {
				request.walletInfo({}, "", res => {
					this.wallet = res.data;
				})
			},

			fetchRedPoint() {
				request.orderRedPoint({}, "", res => {
					this.unpaid = res.data;
				})
			},

			fetchBankCards() {
				request.bankCardInfo({}, "", res => {
					if (res.data && res.data.length > 0) {
						this.bankCard = res.data[0];
					} else {
						this.bankCard = {};
					}
				}, fail => {

				})
			},

			editMineInfoClick() {
				uni.navigateTo({
					url: "/pages/mineInfo/mineInfo"
				})
			},
			loginOutClick() {
				request.clearCache();
				uni.reLaunch({
					url: "/pages/loginRegist/login"
				})
			},

			editPayPwdClick() {
				uni.navigateTo({
					url: "/pages/loginRegist/forgetPassword?type=changePayPwd"
				})
			},
			generateRandomString() {
				return window.btoa(Math.random()).slice(0, 20);
			},
			async toBalance() {
				uni.navigateTo({
					url: "/pages/mineInfo/balance?type=1"
				})

			},

			toDiscount() {
				uni.navigateTo({
					url: "/pages/mineInfo/balance?type=3"
				})
			},

			toBankCard() {
				uni.navigateTo({
					url: "/pages/mineInfo/bankCard"
				})
			},

			toOrder(index) {
				uni.navigateTo({
					url: "/pages/mineInfo/order?index=" + index,
				})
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

			toPromotion() {
				uni.navigateTo({
					url: "/pages/promotion/promotion"
				})
			},

			toOffice() {
				// uni.navigateTo({
				// 	url: "off"
				// })

				uni.navigateTo({
					url: "/pages/promotion/store?type=1"
				})
			},

			//是否有活动
			fetchRules() {
				request.promotionRule({}, "", res => {
					if (res.data) {
						this.showPromotion = true;
					} else {
						this.showPromotion = false;
					}
				})
			},


			shareToKaKao() {
				let s = this.qrcodeString;
				const __this = this;
				// #ifdef WEB

				Kakao.Share.sendDefault({
					objectType: 'feed',
					content: {
						title: __this.shareInfo.title,
						description: __this.shareInfo.description,
						imageUrl: __this.shareInfo.imageUrl,
						link: {
							mobileWebUrl: s,
							webUrl: s,
						},
					},

					buttons: [{
							title: 'Open',
							link: {
								mobileWebUrl: s,
								webUrl: s,
							},
						},

					],
				});

				// #endif


				// #ifdef APP-PLUS
				// 分享图片
				this.$refs.qrcode._saveCode();
				uni.chooseImage({
					count: 1,
					success(res) {
						uni.shareWithSystem({
							type: 'image',
							sizeType: ['original'], //
							sourceType: ['album'],
							imageUrl: res.tempFilePaths[0],
							href: s,
							success() {
								// 分享完成，请注意此时不一定是成功分享
							},
							fail() {
								// 分享失败
							}
						})
					}
				})

				// #endif

			},

		},

	}
</script>

<style scoped>
	.body {
		background-color: #f6f7f9;
		min-height: calc(100vh - var(--window-top) - var(--window-bottom));

	}

	.nav-view {
		height: 44px;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.nav-title {
		font-size: 18px;
		color: black;
		font-weight: 500;

	}

	.nav-left-v {
		width: 36px;
		height: 1px;
	}

	.setimage {
		width: 18px;
		height: 18px;
		padding: 20px;
	}

	.section-one {
		height: 203px;
		width: 100%;
		background-image: url('/static/mine_header_bg.png');
		background-size: cover;
		background-repeat: no-repeat;
		background-position: center;
	}

	/* .p-view {
		height: 40px;
		width: 100%;
	} */
	.personal-view {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 17px;
	}

	.personal-view2 {
		display: flex;
		align-items: center;
	}

	.avatar-img {
		background-color: white;
		width: 52px;
		height: 52px;
		border-radius: 26px;
		/* 	background-color: transparent; */
	}

	.personal-info-view {
		margin-left: 10px;
	}

	.name-v {
		display: flex;
		align-items: center;
	}

	.name {
		color: #000000;
		font-size: 16px;
	}

	.vip-image {
		width: 50px;
		height: 18px;
		margin-left: 10px;
	}

	.phone {
		margin-top: 7px;
		color: #000000;
		font-size: 14px;
	}

	.arrow-image {
		width: 16px;
		height: 16px;
	}

	.setion-two {
		margin-top: -60px;
		background-color: white;
		height: 106px;
		width: calc(100vw - 20px);
		border-radius: 15px;
		margin-left: 10px;
		display: flex;
		align-items: center;
	}

	.item-one {
		flex: 1;
		display: flex;
		flex-direction: column;
		justify-content: space-evenly;
		align-items: center;
		height: 106px;
	}

	.line {
		background-color: #EAEAEA;
		width: 1px;
		height: 60px;
	}

	.item-one-title {
		color: #000000;
		font-size: 16px;
	}

	.money {
		color: #000000;
		font-size: 18px;
		font-weight: bold;
	}

	.item-detail {
		color: #999999;
		font-size: 12px;
	}

	.balance-image {
		width: 36px;
		height: 36px;
	}

	.dicount {
		color: #8BC56C;
		font-size: 18px;
		font-weight: bold;
	}

	.zhang {
		font-size: 14px;
		font-weight: normal;
	}

	.level {
		color: #000000;
		font-size: 18px;
		font-weight: bold;
	}

	.ji {
		font-size: 14px;
		font-weight: normal;
	}

	.setion-three {
		margin-top: 10px;
		background-color: white;
		padding-top: 20px;
		padding-bottom: 20px;
		width: calc(100vw - 20px);
		border-radius: 15px;
		margin-left: 10px;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.setion-three-left {
		margin-left: 15px;
	}

	.invite-btn {
		margin-right: 5px;
		width: 80px;
		height: 34px;
		border-radius: 2px;
		background-color: #8BC56C;
		line-height: 34px;
		text-align: center;
		color: white;
		font-size: 14px;
		flex-shrink: 0;
		margin-left: 5px;
	}

	.invite-btn2 {
		width: 80px;
		height: 34px;
		border-radius: 2px;
		background-color: white;
		border: 1px solid #8BC56C;
		line-height: 34px;
		text-align: center;
		color: #8BC56C;
		font-size: 14px;
		flex-shrink: 0;
		margin-left: 5px;
	}

	.setion-three-left-top {
		margin-left: 15px;
		display: flex;
		align-items: center;
	}

	.setion-three-right-top {
		display: flex;
		align-items: center;
		margin-right: 15px;
	}

	.invite-title {
		color: #000000;
		font-size: 15px;
		font-weight: 500;
	}

	.invite-code {
		margin-left: 10px;
		color: #333333;
		font-size: 14px;
	}

	.code-detai {
		margin-top: 10px;
		color: #333333;
		font-size: 14px;
	}

	.section-four {
		margin-top: 10px;
		background-color: white;
		padding-bottom: 20px;
		width: calc(100vw - 20px);
		border-radius: 15px;
		margin-left: 10px;
		height: 115px;
	}

	.four-header {
		padding: 15px;
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding-left: 15px;
		padding-right: 15px;
	}

	.four-header {
		color: #000000;
		font-size: 15px;
		font-weight: 500;
	}

	.four-more {
		color: #999999;
		font-size: 14px;
	}

	.order-item-v {
		margin-top: 12px;
		display: flex;
		align-items: center;
		padding-left: 15px;
		padding-right: 15px;
	}

	.order-item {
		position: relative;
		flex: 1;
		display: flex;
		align-items: center;
		flex-direction: column;
	}

	.order-item-image {
		width: 32px;
		height: 32px;
	}

	.order-item-text {
		color: #333333;
		font-size: 12px;
		margin-top: 14px;
	}

	.order-more-v {
		display: flex;
		align-items: center;
	}

	.bank-setion {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-top: 10px;
		background-color: white;
		width: calc(100vw - 50px);
		border-radius: 3px;
		margin-left: 10px;
		height: 52px;
		padding-left: 15px;
		padding-right: 15px;
	}

	.bank-text {
		color: #000000;
		font-size: 15px;
		font-weight: 500;
	}

	.bank-add {
		font-size: 14px;
		color: #A3A3A3;
	}

	.login-out-btn {
		/* background-color: rgba(213, 167, 97, 0.1);
		background-color: rgba(213, 167, 97, 0.1); */
		background-color: #8BC56C10;
		color: #8BC56C;
		border-radius: 8px;
		margin-left: 25px;
		width: calc(100vw - 50px);
		height: 42px;
		font-size: 16px;
		text-align: center;
		line-height: 42px;
		position: fixed;
		bottom: calc(var(--window-bottom) + 30px);
	}

	.bank-setion2 {
		margin-top: 10px;
		background-color: white;
		width: calc(100vw - 50px);
		border-radius: 3px;
		margin-left: 10px;
		height: 109px;
		padding-left: 15px;
		padding-right: 15px;
	}

	.bank-header-view {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 52px;
	}

	.bank-card-v2 {
		height: 48px;
		display: flex;

		align-items: center;
		justify-content: space-between;
		box-shadow: 0px 0px 10px 0px rgba(0, 0, 0, 0.06);
	}

	.left-v {
		display: flex;
		align-items: center;
		flex-shrink: 0;
	}

	.right-v {
		flex-grow: 1;
		display: flex;
		align-items: center;
		margin-right: 15px;
		justify-content: space-around;
	}

	.bank-image {
		width: 22px;
		height: 22px;
		margin-left: 13px;
	}

	.delete-icon {
		width: 19px;
		height: 19px;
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
	.qr-view2 {
		background-color: white;
		border-radius: 8px;
		width: 300px;
		padding: 20px;
	}

	.qr-view {
		background-color: white;
		border-radius: 8px;
	}

	.qr-title {
		font-size: 17px;
		font-weight: bold;
		color: #000000;
	}

	.qr-copy-view {
		margin-top: 25px;
		display: flex;
		align-items: center;
		border-radius: 3px;
		overflow: hidden;
		background-color: #FAFAFA;
	}

	.qr-left-view {
		color: #666666;
		font-size: 16px;
		flex-grow: 1;
		padding: 10px;
		white-space: nowrap;
		/* 确保文本在一行内显示 */
		overflow: hidden;
		/* 隐藏溢出的内容 */
		text-overflow: ellipsis;
		/* 使用省略号表示溢出的文本 */
	}

	.qr-right-view {
		padding: 10px;
		font-size: 16px;
		flex-shrink: 0;
		color: #346AFF;
	}

	.qr-code {
		margin-top: 20px;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.save-qr-btn-view {
		display: flex;
		align-items: center;
		justify-content: center;
		padding-bottom: 10px;
	}

	.save-qr-btn {
		margin-top: 10px;
		padding-left: 20px;
		padding-right: 20px;
		padding-top: 10px;
		padding-bottom: 10px;
		background-color: #8BC56C20;
		color: #8BC56C;
		font-size: 16px;
		text-align: center;
		border-radius: 5px;
	}

	.cancel-qr-btn {
		margin-top: 10px;
		padding: 10px;
		font-size: 16px;
		border: 1px solid #F6F7F9;
		background-color: white;
		color: #346AFF;
		text-align: center;
		border-radius: 5px;
	}

	.kokao-share-text {
		color: #666666;
		font-size: 12px;
		text-decoration: none;
	}

	.kakao-view {
		width: 100px;
		margin-top: 20px;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
	}

	.kako-image {
		width: 34px;
		height: 34px;

	}
</style>