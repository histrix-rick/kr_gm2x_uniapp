<template>
	<view class="body">
		<view class="secton-one " v-if="type == 2">
			<!-- <view class="money-text">{{ info.userMoneyMallget }}</view>
			<view class="money-text2">我的收益（元）</view>
			<view class="op-v">
				<view class="btn2-one" @click="toTransfer">转账</view>
				<view class="btn-two" @click="toWithdraw">提现</view>
				<view class="btn-two" @click="bExchangeClick">转成余额</view>
			</view> -->

		</view>

		<view :class="segeType == 1 ? 'secton-one' : 'secton-onexx'" v-else-if="type == 1">
			<view class="sege-view">
				<view class="sege-item-view" @click="selecteeSege(1)">
					<view :class="segeType == 1 ? 'sege-text': 'sege-text-hidden'">{{$t('balance.canUseMoney')}}</view>
					<view :class="segeType == 1 ? 'sege-label-show' : 'sege-label-hidden'"></view>
				</view>
				<view class="sege-item-view" @click="selecteeSege(2)">
					<view :class="segeType == 2 ? 'sege-text': 'sege-text-hidden'">{{$t('balance.freezeMoney')}}</view>
					<view :class="segeType == 2 ? 'sege-label-show' : 'sege-label-hidden'"></view>
				</view>
			</view>

			<view class="money-text" v-show="segeType == 1">{{ formatCurrency(info.balance)}}</view>
			<view class="money-text3 " v-show="segeType == 2">{{ formatCurrency(info.freezeBalance)}}</view>
			<!-- <view class="money-text2">{{$t('wallet.accountBalance')}}</view> -->
			<view class="op-v" v-show="segeType == 1">
				<view class="btn2-one" @click="toTransfer">{{$t('wallet.tranform')}}</view>
				<!-- <view class="btn-two" @click="toRecharge">{{$t('wallet.charege')}}</view> -->
				<view class="btn2-three" @click="toWithdraw">{{$t('wallet.withdraw')}}</view>
			</view>
		</view>

		<view class="secton-three " v-else-if="type == 3">
			<view class="money-text88">{{formatCurrency(info.coupon)}}</view>
			<!-- <view class="money-text2">{{$t('mine.gouwujin')}}</view> -->
		</view>

		<view class="detail-v" id="wallet-setion">
			<view class="detail-v-head" @click="showCateAlert">
				<image src="../../static/sanjiaoxing.png" class="sanjiao" v-if="type != 3"></image>
				<view class="detail-item-v">{{cateInfo.name}}</view>
			</view>
		</view>


		<scroll-view class="scroll-V" :style="{ height: scrollHeight }" @scrolltolower="fetchMore" scroll-y>
			<view class="detail-item-v2" v-for="(item, index) in detailData" :key="index"
				@click="toWithdrawDetail(item)">
				<block v-if="item.billStatus == 2 || !item.billStatus">
					<view >
						<view class="detait-item-v2-text">{{ item.detail }}</view>
						<view class="detait-item-v2-text2">{{ item.createTime }}</view>
					</view>
					<view  :class="parseFloat(item.money) > 0 ? 'detait-item-v2-text4' : 'detait-item-v2-text3'">
						{{ formatCurrency(item.money) }}
					</view>
				</block>
				<block v-else-if="item.billStatus == 1">
					<view >
						<view class="detait-item-v2-text88">{{ item.detail }}</view>
						
						<view class="detait-item-v2-text2">{{ item.createTime }}<text class="detait-item-v2-text90">{{$t('balance.freezeMoney')}}</text></view>
					</view>
					<view  class="detait-item-v2-text89">
						{{ formatCurrency(item.money) }}
					</view>
				</block>
			
				
				
			</view>
		</scroll-view>
		<!-- 充值选择框 -->
		<!--  <van-popup v-model="rechargeShow" position="center"
            :close-on-click-overlay="false">
            <view class="recharge-v">
                <view class="recharge-title">余额充值</view>
                <van-field v-model="rechargeMoney" type="digit"  placeholder="请输入充值金额"  class="recharge-input"/>
                <view class="pay-way-v" @click.stop="chooseRechangeType(1)">
                    <view class="pay-way-left-v">
                        <image src="../../static/wechat-icon.png" class="pay-icon"></image>
                        <view class="pay-way-text">微信支付</view>
                    </view>
                    <image class="gou" src="../../static/gou.png" v-if="rechargeType == 1"></image>
                </view>

                <view class="pay-way-v" @click.stop="chooseRechangeType(2)">
                    <view class="pay-way-left-v">
                        <image src="../../static/ali-icon.png" class="pay-icon"></image>
                        <view class="pay-way-text">支付宝</view>
                    </view>
                    <image class="gou" src="../../static/gou.png"  v-if="rechargeType == 2"></image>
                </view>

                <view class="recharge-bottom-v">
                    <view class="recharge-canel" @click.stop="cancelRecharge">取消</view>
                    <view class="recharge-confirm" @click.stop="confirmRecharge">确定</view>
                </view>
            </view>
        </van-popup> -->

		<!-- 充值上传框 -->
		<!--   <van-popup v-model="rechargeShow2"  closeable position="center"
            :close-on-click-overlay="false">
            <view class="recharge-v">
                <view class="recharge-title">{{this.rechargeType == 1 ? '微信扫码充值' : '支付宝扫码充值'}}</view>
                <image class="recharge-w-a-image" :src="rechargeImage" mode="widthFix"></image>
                <view class="recharge-title2">打款信息</view>
                <view class="recharge-title3">上传支付凭证(请务必上传清晰完整的凭证图片，否则汇款无效)</view>
                <view class="up-v" @click="editImageClick">
                    <image class="up-image" src="../../static/add.png" v-if="!upImagePath"></image>
                    <image class="up-image" :src="upImagePath" mode="AspectFill" v-else></image>
                </view>
                <view class="recharge-confirm2" @click.stop="confirmRecharge2">确认支付</view>
            </view>
        </van-popup> -->

		<!-- 选择规格 -->

		<u-popup :show="showCate" mode="bottom" closeable :closeOnClickOverlay="true" @close="closeCate">
			<view class="cate-v">
				<view class="cate-head-v">{{$t('wallet.chooseTradeType')}}</view>
				<view class="cate-main-v">
					<view v-for="(item, index) in items" :key="index"
						:class="item.selected ? 'cate-item-v-seted' : (item.name ? 'cate-item-v' : 'cate-item-v-tran')"
						@click="chooseCate(item)">
						{{item.name}}
					</view>
				</view>
			</view>
		</u-popup>
		<!-- <van-popup v-model="showCate"  closeable position="bottom"
            :close-on-click-overlay="true">
           
        </van-popup> -->
	</view>
</template>

<script>
	import request from '@/common/request.js';

	export default {
		data() {
			return {
				info: {},
				type: 1, //1-余额 2-收益 3-积分
				detailData: [],
				rechargeShow: false, //充值提示框
				rechargeType: 1, //1-微信 2-支付宝
				rechargeMoney: '', //充值金额
				rechargeShow2: false,
				upImagePath: '',
				rechargeImage: '',
				showCate: false, //选择明细列表
				items: [],
				cateInfo: {
					name: this.$t('wallet.cateOne'),
					"moneyType": ''
				},
				userInfo: getApp().globalData.userInfo,

				scrollHeight: 100,
				scrollHeight2:"",
				scrollHeight3: "",
				pageIndex: 1,
				loading: false,
				noMore: false,

				segeType: 1,
			}
		},
		onLoad(options) {

			this.type = options.type;
			this.fetchData();
			this.fetchDetailInfo();
			if (this.type == 1) {
				this.items = [{
						name: this.$t('wallet.cateOne'),
						selected: true,
						moneyType: '',
					}, {
						name: this.$t('wallet.cateTwo'),
						selected: false,
						moneyType: "1"
					}, {
						name: this.$t('wallet.cateThree'),
						selected: false,
						moneyType: '2'
					},
					{
						name: this.$t('wallet.cateFour'),
						selected: false,
						moneyType: '3'
					}, {
						name: this.$t('wallet.cateFive'),
						selected: false,
						moneyType: '4'
					}, {
						name: '',
						selected: false,
						moneyType: ''
					}
				]
			} else if (this.type == 2) {
				this.items = []
			} else if (this.type == 3) {
				this.cateInfo = {
					name: this.$t('wallet.discountDetail'),
					"moneyType": ''
				}
			}



		},

		onReady() {
			if (this.type == 1) {
				uni.setNavigationBarTitle({
					title: this.$t('wallet.title'),
				});
				uni.setNavigationBarColor({
					backgroundColor: "#F4F7F2",
					frontColor: "#000000"
				})
			} else if (this.type == 2) {
				uni.setNavigationBarTitle({
					title: '收益',
				});
				uni.setNavigationBarColor({
					backgroundColor: "#F4F7F2",
					frontColor: "#000000"
				})

			} else if (this.type == 3) {
				uni.setNavigationBarTitle({
					title: this.$t('mine.gouwujin'),
				});
				uni.setNavigationBarColor({
					backgroundColor: "#F4F7F2",
					frontColor: "#000000"
				})
			}

			const {
				windowHeight,
				windowBottom
			} = uni.getSystemInfoSync();
			let top = 0;
			// let a = uni.getSystemInfoSync();
			// console.log("系统信息", a);
			const query = uni.createSelectorQuery().in(this);
			query
				.select("#wallet-setion")
				.boundingClientRect((data) => {
					top = data.bottom
					// console.log("得到布局位置信息" + JSON.stringify(data));
					// console.log("节点离页面顶部的距离为" + data.bottom);
				})
				.exec();

			this.scrollHeight = windowHeight - top - windowBottom - 20 + "px";
			this.scrollHeight3 = windowHeight - top - windowBottom - 20 + "px";
			this.scrollHeight2 =  windowHeight - top - windowBottom - 20 + 70 + "px";
		},

		onPullDownRefresh() {
			this.pageIndex = 1;
			this.noMore = false;
			this.fetchData();
			this.fetchDetailInfo();
			setTimeout(function() {
				uni.stopPullDownRefresh()
			}, 1000);
		},

		methods: {
			fetchData() {
				request.walletInfo({}, "", res => {
					this.info = res.data;
				})
			},

			showCateAlert() {
				this.showCate = true;
			},

			//选择明细类型
			chooseCate(item) {
				if (!item.name || item.selected) {
					return;
				}
				this.cateInfo = item;
				this.items.forEach(element => {
					if (element.name != item.name) {
						element.selected = false;
					} else {
						element.selected = true;
					}
				});
				this.showCate = false;
				this.noMore = false;
				this.pageIndex = 1;
				this.fetchDetailInfo();

			},

			//明细
			fetchDetailInfo() {
				if (this.loading || this.noMore) {
					return;
				}
				this.loading = true;
				if (this.type == 1) {
					let p = "?pageSize=20&serviceType=" + this.cateInfo.moneyType + "&pageNum=" + this.pageIndex;
					request.walletDetailInfo({}, p, res => {
						if (this.pageIndex == 1) {
							this.detailData = res.data

						} else {
							this.detailData = this.detailData.concat(res.data)
						}
						this.loading = false;
						if (res.data.length < 20) {
							this.noMore = true;
						} else {
							this.noMore = false;
						}
					}, e => {
						this.loading = false;
					})
				} else if (this.type == 3) {
					let p = "?pageSize=20&serviceType=" + this.cateInfo.moneyType + "&pageNum=" + this.pageIndex;
					request.discountDetailInfo({}, p, res => {
						if (this.pageIndex == 1) {
							this.detailData = res.data

						} else {
							this.detailData = this.detailData.concat(res.data)
						}
						this.loading = false;
						if (res.data.length < 20) {
							this.noMore = true;
						} else {
							this.noMore = false;
						}
					}, e => {
						this.loading = false;
					})
				}

			},

			fetchMore() {
				this.pageIndex += 1;
				this.fetchDetailInfo();
			},

			timecampToStr(timecamp) {
				if (
					timecamp == null ||
					timecamp == undefined ||
					timecamp === 0 ||
					timecamp === ""
				) {
					return "";
				}

				let currentDate = new Date(timecamp);
				const y = currentDate.getFullYear();
				const m = currentDate.getMonth() + 1;
				const d = currentDate.getDate();
				let h = currentDate.getHours();
				let mi = currentDate.getMinutes();
				let s = currentDate.getSeconds();
				if (h < 10) {
					h = "0" + h;
				}
				if (mi < 10) {
					mi = "0" + mi;
				}
				if (s < 10) {
					s = "0" + s;
				}
				let str = y + "-" + m + "-" + d + "  " + h + ":" + mi + ":" + s;
				return str;
			},
			//转账
			toTransfer() {
				uni.navigateTo({
					url: "transfer?type=" + this.type,
				})
			},

			//提现
			withdrawClick() {
				uni.navigateTo({
					url: "withdraw?type=" + this.type,
				})
			},


			//明细
			onNavigationBarButtonTap(e) {
				uni.navigateTo({
					url: "walletDetailList?type=" + this.type,
				})
			},



			toTransfer() {
				uni.navigateTo({
					url: "transfer?type=" + this.type,
				})
			},

			toWithdraw() {
				// let code = getApp().globalData.userInfo.memberCode;
				// if (code < 1) {
				// 	uni.showToast({
				// 		title: '非会员不能提现',
				// 		icon: 'none'
				// 	})
				// } else {
				// 	uni.navigateTo({
				// 		url: "withdraw?type=" + this.type,
				// 	})
				// }

				uni.navigateTo({
					url: "withdraw?type=" + this.type,
				})

			},

			//充值
			toRecharge() {
				this.rechargeShow = true;
			},

			//
			chooseRechangeType(type) {
				this.rechargeType = type;
			},
			//取消充值
			cancelRecharge() {
				this.rechargeShow = false;
				this.rechargeMoney = "";
			},

			//确定充值类型
			confirmRecharge() {
				if (this.rechargeMoney) {
					this.rechargeShow = false;
					this.rechargeImage = "";

					request.rechaegeImage({}, res => {
						if (this.rechargeType == 1) {
							this.rechargeImage = res.data.wx;
						} else if (this.rechargeType == 2) {
							this.rechargeImage = res.data.ali;
						}

						this.rechargeShow2 = true;
					})
				}

			},

			//选择充值截图
			editImageClick() {

				const __this = this;
				uni.chooseImage({
					count: 1,
					sizeType: ['compressed'], //可以指定是原图还是压缩图，默认二者都有
					sourceType: ['album'], //从相册选择
					success: function(res) {
						console.log(JSON.stringify(res.tempFilePaths));
						__this.upImagePath = res.tempFilePaths[0];
					}
				});
			},

			//确定充值
			confirmRecharge2() {
				if (!this.upImagePath) {
					uni.showToast({
						title: '请上传支付凭证',
						icon: 'none'
					})
					return;
				}
				let p = "?money=" + this.rechargeMoney;
				request.upPayTicket(this.upImagePath, p, res => {
					this.upImagePath = "";
					this.rechargeMoney = "";
					this.rechargeShow2 = false;
					uni.showToast({
						title: '上传成功'
					});
				})
			},

			//提现进度
			toWithdrawDetail(item) {
				if (item.amountType == 4) {

				} else if (this.type == 1) {
					// uni.navigateTo({
					// 	url:"walletDetail"
					// })
				} else if (this.type == 3) {

				}
			},


			closeCate() {
				this.showCate = false;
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

			selecteeSege(t) {
				this.segeType = t;
				if (t == 1) {
					this.scrollHeight = this.scrollHeight3
				}else if (t == 2) {
					this.scrollHeight = this.scrollHeight2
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
		background-color: #F8F8F8;
	}

	.secton-one {
		height: 250px;
		width: 100%;
		background-color: #F4F7F2;
		display: flex;
		align-items: center;
		flex-direction: column;
		border-radius: 0px 0px 15px 15px;
	}

	.secton-onexx {
		height: 180px;
		width: 100%;
		background-color: #F4F7F2;
		display: flex;
		align-items: center;
		flex-direction: column;
		border-radius: 0px 0px 15px 15px;
	}

	.secton-two {
		height: 200px;
		width: 100%;
		background-color: #EE6300;
		display: flex;
		align-items: center;
		flex-direction: column;
		border-radius: 0px 0px 15px 15px;
	}

	.secton-three {
		height: 150px;
		width: 100%;
		background-color: #F4F7F2;
		display: flex;
		align-items: center;
		flex-direction: column;
		border-radius: 0px 0px 15px 15px;
	}

	.money-text {
		font-size: 36px;
		color: black;
		margin-top: 15px;
		font-weight: 900;
	}
	
	.money-text88 {
		font-size: 36px;
		color: #8BC56C;
		margin-top: 15px;
		font-weight: 900;
	}

	.money-text3 {
		font-size: 36px;
		color: #8BC56C;
		margin-top: 15px;
		font-weight: 900;
	}

	.money-text2 {
		font-size: 16px;
		color: white;
		margin-top: 12px;
		font-weight: 400;
	}

	.item-content {
		display: flex;
		flex-direction: column;
		align-items: center;
		margin-top: 20px;
	}

	.op-v {
		display: flex;
		align-items: center;
		margin-top: 25px;
	}

	.btn-one {
		font-size: 16px;
		color: #8BC56C;
		background-color: white;
		width: 120px;
		height: 40px;
		line-height: 40px;
		text-align: center;
		border-radius: 4px;
	}

	.btn-two {
		font-size: 16px;
		color: white;
		background-color: #8BC56C;
		width: 90px;
		height: 40px;
		line-height: 40px;
		text-align: center;
		border-radius: 4px;
		border: 1px white solid;
		margin-left: 15px;
	}

	.btn2-one {
		font-size: 16px;
		color: white;
		background-color: #8BC56C;
		width: 90px;
		height: 40px;
		line-height: 40px;
		text-align: center;
		border-radius: 4px;
	}

	.btn2-two {
		font-size: 16px;
		color: white;
		background-color: #EE6300;
		width: 90px;
		height: 40px;
		line-height: 40px;
		text-align: center;
		border-radius: 4px;
		border: 1px white solid;
		margin-left: 15px;
	}

	.btn2-three {
		font-size: 16px;
		color: #8BC56C;
		/* 		background-color: #8BC56C10; */
		width: 90px;
		height: 40px;
		line-height: 40px;
		text-align: center;
		border-radius: 4px;
		border: 1px #8BC56C solid;
		margin-left: 15px;
	}

	.right-click-v {
		display: flex;
		align-items: center;
	}

	.arrow-right-image {
		width: 20px;
		height: 20px;
	}

	.detail-v {
		border-radius: 8px 8px 0 0;
		background-color: white;
		width: calc(100vw - 46px);
		padding-left: 13px;
		padding-right: 13px;
		margin-top: -40px;
	}

	.sanjiao {
		width: 8px;
		height: 6px;
		margin-left: 10px;
	}

	.detail-v-head {
		display: flex;
		align-items: center;
		flex-direction: row-reverse;
		border-bottom: 1px solid #EEEEEE;
	}

	.detail-item-v {
		height: 56px;
		text-align: right;
		line-height: 56px;
		color: #444444;
		font-size: 14px;
	}

	.detail-item-v2 {
		height: 56px;
		border-bottom: 1px solid #EEEEEE;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.detait-item-v2-text {
		color: #222222;
		font-size: 14px;
	}

	.detait-item-v2-text2 {
		color: #BDBDBD;
		margin-top: 5px;
		font-size: 12px;
	}
	
	.detait-item-v2-text88 {
		color: #A3A3A3;
		font-size: 14px;
	}
	.detait-item-v2-text89 {
		color: #A3A3A3;
		font-size: 16px;
	}
	
	.detait-item-v2-text90 {
		color: #C55255;
		font-size: 12px;
		margin-left: 4px;
	}

	.detait-item-v2-text3 {
		color: #222222;
		font-size: 16px;
	}

	.detait-item-v2-text4 {
		color: #8BC56C;
		font-size: 16px;
	}

	.recharge-v {
		width: calc(100vw - 100px);
		display: flex;
		align-items: center;
		flex-direction: column;
		background-color: white;
		border-radius: 6px;
		padding-left: 26px;
		padding-right: 26px;
	}

	.recharge-title {
		margin-top: 32px;
		color: #171717;
		font-size: 17px;
		font-weight: 500;
	}

	.recharge-title2 {
		margin-top: 14px;
		color: #3D3D3D;
		font-size: 16px;
		font-weight: 500;
	}

	.recharge-title3 {
		margin-top: 10px;
		color: #999999;
		font-size: 12px;
		font-weight: 500;
		text-align: center;
	}

	.up-v {
		margin-top: 14px;
		height: 76px;
		width: 76px;
	}

	.up-image {
		height: 76px;
		width: 76px;
	}

	.recharge-w-a-image {
		width: 278px;
	}

	.recharge-input {
		margin-top: 12px;
		height: 40px;
		width: 100%;
		background-color: #FAFAFA;
	}

	.pay-way-v {
		display: flex;
		margin-top: 10px;
		height: 50px;
		align-items: center;
		justify-content: space-between;
		width: 100%;
	}

	.pay-way-left-v {
		display: flex;
		align-items: center;

	}

	.pay-icon {
		width: 20px;
		height: 16px;
	}

	.pay-way-text {
		font-size: 15px;
		color: #222222;
		margin-left: 10px;
	}

	.gou {
		height: 16px;
		width: 11px;
	}

	.recharge-bottom-v {
		width: 100%;
		display: flex;
		margin-top: 27px;
		align-items: center;
		margin-bottom: 32px;
		justify-content: space-between;
	}

	.recharge-canel {
		background-color: #EDEDED;
		border-radius: 4px;
		height: 44px;
		width: 115px;
		color: #1D1D1D;
		font-size: 16px;
		text-align: center;
		line-height: 44px;
	}

	.recharge-confirm {
		background-color: #8BC56C;
		border-radius: 4px;
		height: 44px;
		width: 115px;
		color: white;
		font-size: 16px;
		text-align: center;
		line-height: 44px;
	}

	.recharge-confirm2 {
		background-color: #8BC56C;
		border-radius: 4px;
		height: 44px;
		width: 115px;
		margin-top: 30px;
		color: white;
		font-size: 16px;
		text-align: center;
		line-height: 44px;
		margin-bottom: 30px;
	}

	.cate-v {
		background-color: white;

		padding: 10px;
	}

	.cate-head-v {
		height: 47px;
		border-bottom: 1px solid #EEEEEE;
		text-align: center;
		line-height: 47px;
		font-size: 15px;
		color: #222222;
	}

	.cate-main-v {
		padding: 20px 10px;
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		justify-content: space-between;
	}

	.cate-item-v {
		margin-top: 10px;
		width: 100px;
		height: 57px;
		background-color: #F7F7F7;
		border-radius: 4px;
		text-align: center;
		line-height: 52px;
		color: #222222;
		font-size: 15px;
	}

	.cate-item-v-seted {
		margin-top: 10px;
		width: 100px;
		height: 57px;
		border-radius: 4px;
		text-align: center;
		line-height: 57px;
		background-color: #8BC56C;
		color: white;
	}

	.cate-item-v-tran {
		opacity: 0;
		margin-top: 10px;
		width: 100px;
		height: 57px;
		background-color: #F7F7F7;
		border-radius: 4px;
		text-align: center;
		line-height: 57px;
		color: #222222;
		font-size: 15px;
	}

	.scroll-V {
		width: calc(100vw - 46px);
		padding-left: 13px;
		padding-right: 13px;
		background-color: white;

	}

	.sege-view {
		width: 100%;
		display: flex;
		align-items: center;
		height: 48px;
		justify-content: space-between;
	}

	.sege-item-view {
		flex: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.sege-text {
		color: #8BC56C;
		font-size: 17px;
		font-weight: 500;
	}

	.sege-text-hidden {
		color: #333333;
		font-size: 17px;
		font-weight: 350;
	}

	.sege-label-show {
		margin-top: 5px;
		width: 20px;
		height: 2px;
		background-color: #8BC56C;
	}

	.sege-label-hidden {
		margin-top: 5px;
		width: 20px;
		height: 2px;
		opacity: 0;
	}
</style>