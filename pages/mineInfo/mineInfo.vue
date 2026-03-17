<template>
	<view class="body">
		<!-- 头像 -->
		<view class="item-one" @click="editAvat">
			<view class="left-text">{{$t('mineinfo.avter')}}</view>
			<view class="item-one-right-content">
				<image class="ava-image" :src="info.headUrl ? info.headUrl : '../../static/pic_p.png'"
					mode="aspectFill"></image>
				<image src="../../static/arrow-right.png" class="arrow-right-image"></image>
			</view>
		</view>
		
		<!-- 昵称 -->
		<view class="item-two" @click="editNickClick">
			<view class="left-text">{{$t('mineinfo.nick')}}</view>
			<view class="item-one-right-content">
				<view class="right-text">{{ info.nickname }}</view>
				<image src="../../static/arrow-right.png" class="arrow-right-image"></image>
			</view>
		</view>

		<!-- 账户 -->
		<view class="item-two">
			<view class="left-text">{{$t('mineinfo.account')}}</view>
			<view class="item-one-right-content">
				<view class="right-text">{{ info.account }}</view>
				<image class="arrow-right-image"></image>
			</view>
		</view>
			
			<!-- 电话 -->
		<view class="item-two">
			<view class="left-text">{{$t('mineinfo.phone')}}</view>
			<view class="item-one-right-content">
				<view class="right-text">{{ info.phone }}</view>
				<image class="arrow-right-image"></image>
			</view>
			<!-- <view class="item-one-right-content" v-else @click="toBindPhone">
                <view class="moble22">{{$t('mineinfo.bindPhone')}}</view>
                <image src="../../static/arrow-right.png" class="arrow-right-image"></image>
            </view> -->
		</view>
		
		<!-- 地址 -->
		<!-- <view class="item-two" @click="toAddress">
			<view class="left-text">{{$t('mineinfo.address')}}</view>
			<view class="item-one-right-content">
				<view></view>
				<image src="../../static/arrow-right.png" class="arrow-right-image"></image>
			</view>
		</view> -->

		<!-- 交易密码 -->
		<view class="item-two" @click="editPayPwdClick">
			<view class="left-text">{{$t('mineinfo.eiitPayPwd')}}</view>
			<view class="item-one-right-content">
				<view></view>
				<image src="../../static/arrow-right.png" class="arrow-right-image"></image>
			</view>
		</view>

		<!-- 安全中心 -->
		<view class="item-two" @click="toSecureClick">
			<view class="left-text">{{$t('mineinfo.anquanzhongx')}}</view>
			<view class="item-one-right-content">
				<view></view>
				<image src="../../static/arrow-right.png" class="arrow-right-image"></image>
			</view>
		</view>

		<!-- 银行卡管理 -->
		<view class="bank-setion" @click="toBankCard" v-if="!bankCard.id">
			<view class="left-text">{{$t('mine.bankCard')}}</view>
			<view class="order-more-v">
				<view class="bank-add">{{$t('mine.add')}}</view>
				<image src="../../static/arrow-right.png" class="arrow-image"></image>
			</view>
		</view>

		<view class="bank-setion2" @click="toBankCard" v-else>
			<view class="bank-header-view">
				<view class="left-text">{{$t('mine.bankCard')}}</view>
				<view class="order-more-v">
					<view class="bank-add">{{$t('mine.add2')}}</view>
					<image src="../../static/arrow-right.png" class="arrow-image"></image>
				</view>
			</view>
			<view class="bank-card-v2">
				<view class="left-v">
					<image src="../../static/bank_card.png" class="bank-image"></image>
					<view class="bank-name">{{ bankCard.bankName }}</view>
				</view>
				<view class="right-v">
					<view class="bank-num">{{ bankCard.bankCardId }}</view>
					<image src="" class="delete-icon"></image>
				</view>
			</view>

		</view>
		
		<!-- 我的邀请人 -->
		<!-- <view class="item-three">
			<view class="left-text">{{$t('mineinfo.mineInvite')}}</view>
			<view class="item-one-right-content">
				<view class="right-text">{{info.recomAccount}}</view>
				<image  class="arrow-right-image"></image>
			</view>
		</view> -->
		
		<!-- 直属领导 -->
		<!-- <view class="item-two" >
			<view class="left-text">{{$t('mineinfo.mineBoss')}}</view>
			<view class="item-one-right-content">
				<view class="right-text">{{info.parentAccount}}</view>
				<image  class="arrow-right-image"></image>
			</view>
		</view> -->
		
		<!-- 语言 -->
		<view class="item-three" @click="changeLangueClick">
			<view class="left-text">{{$t('mineinfo.langu')}}</view>
			<view class="item-one-right-content">
				<view class="right-text">{{ lanString}}</view>
				<image src="../../static/arrow-right.png" class="arrow-right-image"></image>
			</view>
		</view>
		
		<!-- 关于我们 -->
		<view class="item-two" @click="toAbountUs">
			<view class="left-text">{{$t('mineinfo.about')}}</view>
			<view class="item-one-right-content">
				<view class="right-text"></view>
				<image src="../../static/arrow-right.png" class="arrow-right-image"></image>
			</view>
		</view>

		<!-- <view class="item-three" @click="editPwdClick">
			<view class="left-text">{{$t('mineinfo.changeLoginPwd')}}</view>
			<view class="item-one-right-content">
				<view></view>
				<image src="../../static/arrow-right.png" class="arrow-right-image"></image>
			</view>
		</view> -->


	</view>
</template>

<script>
	import request from '@/common/request.js';

	export default {
		data() {
			return {
				info: {},
				bankCard: {},
			}
		},
		onLoad(options) {
			this.info = getApp().globalData.userInfo;
			let la = getApp().globalData.language;
			
			console.log(la);
		},
		
		onShow() {
			this.fetchBankCards()
		},
		
		computed: {
			lanString() {
				let l = getApp().globalData.language
				if (l == 'ko') {
					return "한국어"
				}else if (l == 'zh-Hans') {
					return "中文"
				}else if (l == 'en') {
					return "English"
				}
				
				return ""
			},
		},

		methods: {
			fetchBankCards() {
			    request.bankCardInfo({},"", res => {
					if (res.data && res.data.length > 0 ) {
						this.bankCard = res.data[0];
					}else {
						this.bankCard = {};
					}
			    }, fail => {
			
			    })
			},
			
			toAddress() {
				uni.navigateTo({
					url: "/pages/address/address",

				})
			},

			//编辑昵称
			editNickClick() {
				const __this = this;
				uni.showModal({
					title: this.$t('mineinfo.editNickNameTitle'),
					editable: true,
					success: function(res) {
						console.log(res);
						if (res.confirm) {

							console.log('用户点击确定');
							let nick = res.content;
							if (nick) {
								__this.editNickNameConfirm(nick)
							}
						}
					}
				})
			},

			editNickNameConfirm(name) {
				const __this = this;
				let p = "?nickname=" + name;
				request.editNickName({}, p, res => {
					uni.showToast({
						title: __this.$t('mineinfo.editSuccess'),
						icon: "success"
					})
					this.getuserinfo();
				})
			},

			//编辑头像
			editAvat() {
				const __this = this;
				// #ifdef APP-PLUS
				uni.chooseMedia({
				  count: 1,
				  mediaType: ['image'],
				  sourceType: ['album'],
				  sizeType:['compressed'],
				  success(res) {
				    console.log(res.tempFiles)
					request.uploadFile("/user/updateHead", res.tempFiles[0].tempFilePath, res => {
							uni.showToast({
								title: __this.$t('mineinfo.editSuccess'),
								icon: "success"
							})
							__this.getuserinfo();
					},
					e => {
						console.log("失败")
						uni.showToast({
							title: 'fail',
							icon: "none"
						})
					}
					)
				  }
				})
				
				// #endif
				
				// #ifdef WEB
				uni.chooseImage({
					count: 1, //默认9
					sizeType: ['compressed'], //可以指定是原图还是压缩图，默认二者都有
					sourceType: ['album'], //从相册选择
					success: function(res) {
						console.log(JSON.stringify(res.tempFilePaths));
				
						request.uploadFile("/user/updateHead", res.tempFilePaths[0], res => {
							uni.showToast({
								title: __this.$t('mineinfo.editSuccess'),
								icon: "success"
							})
							__this.getuserinfo();
					},
					e => {
						console.log("失败")
						uni.showToast({
							title: 'fail',
							icon: "none"
						})
					})
					}
				});
				// #endif
				
				
				
				
				// uni.authorize({
				//     scope: 'scope.camera',
				//     success() {
				        
				//     },
				// 	fail() {
				// 		console.log("没有权限")
				// 	}
				// })
				
				
				

			},

			getuserinfo() {
				request.userInfo({}, "", res => {
					this.info = res.data;
					getApp().globalData.userInfo = res.data;
					uni.setStorage({
						key: 'userInfo',
						data: res.data,
					});
				})
			},

			//设置交易密码
			editPayPwdClick() {
				uni.navigateTo({
					url: "/pages/loginRegist/forgetPassword?type=changePayPwd"
				})
			},

			//管理银行卡
			toBankCard() {
				uni.navigateTo({
					url:"/pages/mineInfo/bankCard"
				})
			},
			
			//安全中心
			toSecureClick() {
				uni.navigateTo({
					url:"/pages/mineInfo/secure"
				})
			},
			
			//关于我们
			toAbountUs() {
				uni.navigateTo({
					url:"/pages/mineInfo/aboutUs"
				})
			},
			
			//修改语言
			changeLangueClick() {
				uni.navigateTo({
					url:'/pages/mineInfo/language'
				})
			},

		},
	}
</script>

<style scoped>
	.body {
		background-color: #F8F8F8;
		min-height: calc(100vh - var(--window-top));
	}

	.item-one {
		height: 70px;
		background-color: white;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding-left: 15px;
		padding-right: 15px;
		border-bottom: 1px solid #F8F8F8;
	}

	.left-text {
		font-size: 14px;
		color: #333333;
	}

	.right-text {
		color: #666666;
		font-size: 14px;
	}

	.ava-image {
		background-color: white;
		height: 60px;
		width: 60px;
		border-radius: 5px;
	}

	.item-one-right-content {
		display: flex;
		align-items: center;
	}

	.arrow-right-image {
		width: 20px;
		height: 20px;
	}

	.item-two {
		height: 50px;
		background-color: white;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding-left: 15px;
		padding-right: 15px;
		border-bottom: 1px solid #F8F8F8;
	}

	.item-three {
		margin-top: 10px;
		height: 50px;
		background-color: white;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding-left: 15px;
		padding-right: 15px;

	}

	.moble22 {
		color: #3C96FF;
	}

	.bank-setion {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-top: 10px;
		background-color: white;
		border-radius: 3px;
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
		background-color: #8BC56C10;
		color: #8BC56C;
		border-radius: 8px;
		margin-left: 17.5px;
		width: calc(100vw - 35px);
		height: 42px;
		font-size: 16px;
		text-align: center;
		line-height: 42px;
		margin-top: 30px;
		margin-bottom: 30px;
	}

	.bank-setion2 {
		margin-top: 10px;
		background-color: white;
		border-radius: 3px;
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

	.arrow-image {
		width: 20px;
		height: 20px;
	}

	.order-more-v {
		display: flex;
		align-items: center;
	}
</style>