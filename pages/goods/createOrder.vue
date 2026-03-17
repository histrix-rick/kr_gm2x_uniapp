<template>
	<view>
		<!-- 选择物流方式 -->
		<block v-if="logisticsTypeArray.length > 1">
			<!-- <uni-section :title="$t('order.logisticsType22')" type="line" titleColor="#000" titleFontSize="17px">
			</uni-section> -->
			<view class="section-view">
				<view class="shuline"></view>
				<view class="section-normal-tiel">{{ $t('order.logisticsType22') }}</view>
			</view>
			<u-radio-group v-model="logistics" placement="column" @change="logisticsRadio">
				<u-radio :class="logistics == item.name ? 'logistics-radio-selected' : 'logistics-radio'"
					activeColor="#8BC56C" shape="square" labelSize="16" labelColor="#000"
					v-for="(item, index) in logisticsTypeArray" :key="index" :label="item.name" :name="item.name">
				</u-radio>
			</u-radio-group>
		</block>

		<!-- 自提 -->
		<block v-if="logistics == this.$t('order.selfType')">
			<view class="gap-view"></view>
			<view class="office" @click="chooseOfficeClick" v-if="!officeInfo.id">
				<view class="office-item-v">
					<image class="office-image" src="../../static/order_office.png"></image>
					<view class="choose-office-text">{{ $t('order.chooseOffice') }}</view>
				</view>
				<image src="../../static/arrow-right.png" class="arrow-right"></image>
			</view>

			<view class="office2" @click="chooseOfficeClick" v-else>
				<view class="office-item-v">
					<image class="office-image" src="../../static/order_office.png"></image>
					<view class="office2-detail-v">
						<view class="office2-name">{{ officeInfo.workroomName }}</view>
						<view class="office2-address">{{ $t('order.chooseOffice') }}{{ officeInfo.address }}</view>
					</view>
				</view>

				<image src="../../static/arrow-right.png" class="arrow-right"></image>
			</view>
		</block>

		<!-- 已选择地址 -->
		<block v-if="addressData && addressData.id && addressData.postalCode && logistics == this.$t('order.sendType')">
			<view class="gap-view"></view>
			<!-- <uni-section :title="$t('order.recipientAddressTitle')" type="line" titleColor="#000" titleFontSize="17px">

			</uni-section> -->
			<view class="section-view">
				<view class="shuline"></view>
				<view class="section-normal-tiel">{{ $t('order.recipientAddressTitle') }}</view>
			</view>
			<view class="address-item-content-v" @click="selectAddressClick">
				<view class="address-left-v">
					<image src="../../static/order_address_label.png" class="addres-label-image"></image>
					<view class="address-info-v">
						<view class="address-title-v"><text>{{ addressData.consigneeAddressPath }},&nbsp;</text>
							<text>{{ addressData.detail }}</text>
						</view>
						<text class="address-user-info">{{ addressData.name }}&nbsp;{{ addressData.mobile }}</text>
					</view>
				</view>
				<image src="../../static/arrow-right.png" class="arrow-right"></image>
			</view>
		</block>


		<!-- 发货 -->
		<!-- 未选择地址 -->

		<block v-else-if="logistics == this.$t('order.sendType')">
			<view class="gap-view"></view>
			<!-- <uni-section :title="$t('order.recipientAddressTitle')" type="line" titleColor="#000" titleFontSize="17px">
				
			</uni-section> -->

			<view class="section-view">
				<view class="shuline"></view>
				<view class="section-normal-tiel">{{ $t('order.recipientAddressTitle') }}</view>
			</view>

			<view class="address-item-content-v" @click="selectAddressClick">
				<view class="address-left-v">
					<image src="../../static/order_address_label.png" class="addres-label-image"></image>
					<view class="address-info-v">
						<view class="address-title-v">{{ $t('crateOrder.addAddress') }}</text>
						</view>
						<!-- <text class="address-user-info">{{addressData.name}}&nbsp;{{addressData.mobile}}</text> -->
					</view>
				</view>
				<image src="../../static/arrow-right.png" class="arrow-right"></image>
			</view>
		</block>
		<block v-else-if="logistics == this.$t('order.sendType')">
			<view class="gap-view"></view>
			<uni-section :title="$t('order.recipientAddressTitle')" type="line" titleColor="#000" titleFontSize="17px">
				<template v-slot:right>
					<view class="same-bbtn" @click="selectAddressClick">{{ $t('order.chooseAddress') }}</view>
				</template>
			</uni-section>
			<!-- 收件人 -->
			<view class="item-content-v">
				<view class="name-text">{{ $t('order.recipientAddressName') }}</view>
				<view class="input-v">
					<input :placeholder="addressP" class="name-input" v-model="userName" />
				</view>
			</view>

			<!-- 电话号码 -->
			<view class="item-content-v">
				<view class="name-text">{{ $t('order.recipientPhone') }}</view>
				<view class="input-v5">
					<uni-data-select placement="top" class="data-select" placeholder="" v-model="userPhonePre"
						:localdata="phonePreData"></uni-data-select>
					<view class="input-v6">
						<input class="input-phone" :placeholder="phoneP" v-model="userPhone" />
					</view>
				</view>
			</view>

			<!-- 查找地址 -->
			<view class="item-content-v">
				<view class="name-text">{{ $t('order.recipientAddress') }}</view>
				<view class="input-v5">
					<view class="find-address-btn" @click="findAddressClick">{{ $t('order.recipientFindAddress') }}
					</view>
					<view class="address-input-v2">
						<input class="input-phone" disabled v-model="addressProvince" />
					</view>
				</view>
			</view>

			<!-- 地址 -->
			<view class="item-content-v">
				<view class="name-text"></view>
				<view class="address-input-v">
					<input class="name-input" v-model="addressArea" disabled />
				</view>
			</view>

			<!-- 详细地址 -->
			<view class="item-content-v">
				<view class="name-text"></view>
				<view class="input-v">
					<input :placeholder="addressDetailP" class="name-input" v-model="userAddressDetai" />
				</view>
			</view>

			<!-- 是否默认地址 -->
			<view class="item-content-v">
				<view class="name-text">{{ $t('order.recipientAddressDefault') }}</view>
				<switch color="#8BC56C" :checked="addressDefault" @change="defaultChange"></switch>
			</view>

		</block>


		<!-- 备注 -->
		<!-- <view class="item-content-v">
			<view class="input-v10">
				<input  class="tips-input" :placeholder="addressTipP"/>
			</view>
		</view> -->


		<!-- <view class="gap-view"></view>
		<uni-section :title="$t('order.recipientCustomsCode')" type="line" titleColor="#000" titleFontSize="17px">
		</uni-section> -->
		<!-- 通关码 -->
		<!-- <view class="item-content-v">
			<view class="input-v10">
				<input  class="tips-input" :placeholder="codeTipP"/>
			</view>
		</view>
		
		<view class="item-content-v">
			<view class="input-v11">
				<view class="code-text">{{$t('order.cofirmCustomsCode')}} ></view>
			</view>
		</view>
		
		<checkbox-group @change="codeCheckChange"> 
		<view class="code-tip-view">
			<checkbox value="codeCheck" :checked="codeCheck"></checkbox>
			<view class="text4">{{$t('order.recipientCustomsCodeTip')}}</view>
		</view>
		</checkbox-group> -->


		<view class="gap-view"></view>
		<!-- <uni-section :title="$t('order.goodsTitle')" type="line" titleColor="#000" titleFontSize="17px">
		
		</uni-section> -->

		<view class="section-view">
			<view class="shuline"></view>
			<view class="section-normal-tiel">{{ $t('order.goodsTitle') }}</view>
		</view>
		<!-- 商品 -->
		<block v-for="(item, index) in goods" :key="index">
			<view class="goods-vvvv">
				<!-- <view class="goods-header-v">
					<view class="goods-from-text">复购区</view>
					<view class="goods-cost">{{$t('order.yunfei')}}：{{$t('order.baoyou')}}</view>
				</view>
				<view class="goods-send-type">{{$t('order.companySend')}}</view> -->
				<view class="goods-v">
					<image class="goods-image" mode="aspectFill" :src="item.goodsImageUrl"></image>
					<view class="goods-info-v">
						<view class="goods-name">{{ item.goodsName }}</view>
						<view class="goods-sku"> {{ item.skuSpecDetail }}</view>
						<view class="goods-price-num-v">
							<view class="goods-price" v-if="userInfo.membershipLevel >= 1 && item.totalVipPrice">
								{{ formatCurrency(item.totalVipPrice) }}{{ $t('mine.yuan') }}
							</view>
							<view class="goods-price" v-else>{{ formatCurrency(item.totalPrice) }}{{ $t('mine.yuan') }}
							</view>
							<view class="shu"> </view>
							<view class="goods-num">{{ item.num }}{{ $t('cart.jian') }}</view>
						</view>

					</view>
				</view>

			</view>

		</block>

		<!-- 抵扣券 -->

		<view class="gap-view" v-if="totalDicount > 0"></view>
		<!-- <uni-section :title="$t('order.discountTitle')" v-if="totalDicount > 0" type="line" titleColor="#000"
			titleFontSize="17px">
		</uni-section> -->
		<view class="section-view" v-if="totalDicount > 0">
			<view class="shuline"></view>
			<view class="section-normal-tiel">{{ $t('order.discountTitle') }}</view>
		</view>
		<view class="disocunt-v" v-if="totalDicount > 0">
			<view class="dicount-left-v"> <text class="dicount-left-text1"></text><text class="dicount-left-text2">{{
				formatCurrency(canUseDiscount) }}</text> </view>
			<view class="dicount-right-v">
				<!-- <view class="dicount-detail" v-if="userInfo.membershipLevel >= 1 && houtaiVipPrice > 0">
					{{$t('order.discountInLeft')}}{{ formatCurrency(houtaiVipPrice)}}-{{formatCurrency(totalDicount)}}={{formatCurrency(dicountVipResultMoney)}}{{$t('mine.yuan')}}
				</view>
				<view class="dicount-detail" v-else>
					{{$t('order.discountInLeft')}}{{ formatCurrency(houtaiPrice)}}-{{formatCurrency(totalDicount)}}={{formatCurrency(dicountResultMoney)}}{{$t('mine.yuan')}}
				</view> -->

				<view class="dicount-detail">
					{{ $t('order.discountInLeft2') }}{{ formatCurrency(totalDicount) }}
				</view>



				<view class="dicount-op-v">
					<!-- <view class="give-up-btn" @click="giveUpClick">放弃</view> -->
					<view class="user-dicount-btn" @click="userDiscountClick" v-if="!useDicount">{{ $t('order.userNow')
					}}
					</view>
					<view class="user-dicount-btn" @click="giveUpClick" v-else>{{ $t('order.cancelNow') }}</view>
				</view>
			</view>
		</view>



		<!-- <view class="pay-v">
			<view class="pay-content-v">
				<image src="../../static/radio-unselcted.png" class="radio-image"></image>
				<image src="../../static/oder_pay_bank.png" class="pay-type-image"></image>
				<view class="pay-text">{{$t('order.payBank')}}</view>
			</view>
		</view>
		
		<view class="pay-v">
			<view class="pay-content-v">
				<image src="../../static/radio-unselcted.png" class="radio-image"></image>
				<image src="../../static/order_pay_other.png" class="pay-type-image2"></image>
				<view class="pay-text">{{$t('order.payOtherTitle')}}</view>
			</view>
		</view>
		 -->
		<!-- 订单金额 -->
		<view class="gap-view"></view>
		<!-- <uni-section :title="$t('order.payMonetyTitle')" type="line" titleColor="#000" titleFontSize="17px">
		</uni-section> -->
		<view class="section-view">
			<view class="shuline"></view>
			<view class="section-normal-tiel">{{ $t('order.payMonetyTitle') }}</view>
		</view>
		<view class="money-v">
			<view class="money-left-title">{{ $t('order.orderTotalMoney') }}</view>
			<view class="money-right-title" v-if="userInfo.membershipLevel >= 1 && houtaiVipPrice > 0">
				{{ formatCurrency(houtaiVipPrice) }}
			</view>
			<view class="money-right-title" v-else>{{ formatCurrency(houtaiPrice) }}</view>
		</view>
		<view class="money-v" v-if="logistics == this.$t('order.sendType')">
			<view class="money-left-title">{{ $t('order.expressMoneyTitle') }}</view>
			<view class="money-right-title2">{{ formatCurrency(fee) }}</view>
		</view>
		<view class="money-v">
			<view class="money-left-title">{{ $t('order.discountMoney') }}</view>
			<view class="money-right-title2">{{ useDicount ? formatCurrency(canUseDiscount) : 0 }}</view>
		</view>
		<view class="money-v">
			<view class="money-left-title2">{{ $t('order.payMoney') }}</view>
			<view class="money-right-title3" v-if="userInfo.membershipLevel >= 1 && goodsTotalVipPrice > 0">
				{{ formatCurrency(goodsTotalVipPrice) }}
			</view>
			<view class="money-right-title3" v-else>{{ formatCurrency(goodsTotalPrice) }}</view>
		</view>

		<!-- 选择支付方式 -->
		<view class="gap-view"></view>
		<!-- <uni-section :title="$t('order.payTitle')" type="line" titleColor="#000" titleFontSize="17px">
		</uni-section> -->
		<view class="section-view">
			<view class="shuline"></view>
			<view class="section-normal-tiel">{{ $t('order.payTitle') }}</view>
		</view>
		<view class="pay-v" v-for="(payItem, index) in payWayArray" :key="index" @click="selectedPayWay(payItem)">
			<view class="pay-content-v">
				<image
					:src="payItem == selectedPay ? '../../static/radio-selcted.png' : '../../static/radio-unselcted.png'"
					class="radio-image"></image>
				<view class="pay-text">{{ payItem }}</view>
			</view>


			<!-- <view class="pay-tips">优惠</view> -->
		</view>

		<view class="gap-view"></view>

		<!-- 协议 -->
		<!-- <checkbox-group>
			<view class="term-view">
				<checkbox value="allTerm"></checkbox>
				<view class="term-text1">{{$t('order.termTitle')}}</view>
			</view>
				
			<view class="term-view2">
				<view class="term-view3">
					<checkbox value="allTerm" style="transform:scale(0.7)"></checkbox>
					<view class="term-text2">{{$t('order.termTitle2')}}</view>
				</view>
				
				<view class="term-view3">
					<checkbox value="allTerm" style="transform:scale(0.7)"></checkbox>
					<view class="term-text2">{{$t('order.termTitle3')}}</view>
				</view>
			</view>
			
		</checkbox-group>
		
		<view class="term-view2">
			<view class="term-text3">{{$t('order.termAge')}}</view>
			<view class="term-text3">{{$t('order.termTitle4')}}</view>
		</view> -->

		<view class="pay-btn" @click="createOrderReady" v-if="userInfo.membershipLevel >= 1 && goodsTotalVipPrice">
			{{ $t('order.payBtnTitle') }}{{ formatCurrency(goodsTotalVipPrice) }}{{ $t('order.payBtnTitle2') }}
		</view>
		<view class="pay-btn" @click="createOrderReady" v-else>
			{{ $t('order.payBtnTitle') }}{{ formatCurrency(goodsTotalPrice) }}{{ $t('order.payBtnTitle2') }}
		</view>

		<view class="gap-view2"></view>

		<findAddress :showFindAddress="showFind" @chooseAddress="chooseAddress"></findAddress>

		<!-- 支付-输入密码 -->
		<popupPwd :openPopup.sync="showPwd" @payBalanceEvent="passwrodFinish" @close="closePwd" />

		<u-popup :show="showTossPay" mode="center" closeable @close="closeToss" :closeOnClickOverlay="false">
			<view class="toss-pay-view">
				<!-- 支付UI -->
				<div id="payment-method"></div>
				<!-- 用户协议UI -->
				<div id="agreement"></div>

				<!-- 支付按钮 -->

				<view class="toss-pay-btn" @click="tossPay">支付</view>
			</view>
		</u-popup>


		<u-popup :show="showWebTossPay" mode="center" closeable @close="closeWebToss" :closeOnClickOverlay="false">
			<web-view src="http://192.168.0.106:8080/#/pages/goods/orderWeb" :fullscreen="false"></web-view>
		</u-popup>


	</view>
</template>

</script>

<script>
import {
	loadTossPayments
} from "@tosspayments/tosspayments-sdk"
import ENV_CONFIG from '@/common/env.js';
import findAddress from '@/components/findAddress.vue';
import {
	accMul,
	accAdd
} from "@/common/util";
import request from '@/common/request.js';
import popupPwd from "@/components/popupPwd.vue";

export default {
	data() {
		return {
			tossPayment: null,
			value: '',
			nameP: this.$t('order.recipientNamePlacholder'),
			emailP: this.$t('order.recipientEmailPlacholder'),
			chooseP: this.$t('order.recipientChoosePlacholder'),
			phoneP: this.$t('order.recipientPhonePlacholder'),
			addressP: this.$t('order.recipientAddressNamePlacholder'),
			addressDetailP: this.$t('order.recipientAddressDetailPlacolder'),
			addressTipP: this.$t('order.recipientAddressTips'),
			codeTipP: this.$t('order.recipientCustomsCodePlacholder'),
			codeCheck: false,

			phonePreData: [{
				text: '+86',
				value: '+86',
			},
			{
				text: '+82',
				value: '+82',
			}
			],

			goods: [],
			showFind: false,

			addressProvince: "",
			addressData: {}, //选择的地址
			searchAddress: {}, //查找到的地址

			userName: "",
			userPhone: "",
			userPhonePre: "",
			addressArea: "", //地址地区
			userAddressDetai: "",
			addressDefault: false,
			goodsType: 1, //1商城 2礼包 3购物车
			payWayArray: [], //支付方式
			selectedPay: "", //选择的支付方式
			canUseDiscount: 0, //可以使用的购物金
			useDicount: true, //是否使用购物金
			fee: 0, //物流
			userInfo: getApp().globalData.userInfo,
			showPwd: false,
			orderSN: "",
			showTossPay: false,
			tossWegate: null,
			orderData: {},
			showWebTossPay: false,

			logisticsTypeArray: [], //物流方式
			logistics: "", //选择物流方式
			officeInfo: {}, //选择的自提店铺
			logisticsString: this.$t('order.logisticsType22'),

		}
	},

	components: {
		findAddress,
		popupPwd
	},

	onLoad(options) {
		this.goodsType = options.type;
		try {
			let goods = uni.getStorageSync("goods");
			this.goods = goods;
			console.log("goods", goods);
		} catch {

		}
		console.log(getApp().globalData.userInfo)
		this.fetchPayWay();
		this.fetchAddressList()
		this.fetchLogisticsTypeInfo()
		const __this = this;
		setTimeout(function () {
			__this.fetchDicount();
		}, 500);
		// 使用Promise链式调用代替await避免语法错误
		const customerKey = getApp().globalData.userInfo.phone;
		loadTossPayments('live_ck_ma60RZblrq7nRNZP6jWe3wzYWBn1')
			.then(tossPayments => {
				const payment = tossPayments.payment({ customerKey });
				this.tossPayment = payment;
			})
			.catch(error => {
				console.error('TossPay SDK加载失败:', error);
			});
	},

	onReady() {

	},

	onUnload() {
		this.tossWegate = null;
	},

	computed: {

		//商品总额
		goodsTotalPrice() {
			let data = this.goods;
			let price = 0;
			data.forEach(item => {
				let p = accMul(item.price, item.num);
				price = accAdd(price, p);
			})
			if (this.useDicount) {
				price -= parseFloat(this.canUseDiscount);
			}
			if (this.fee && this.logistics == this.$t('order.sendType')) {
				price += parseFloat(this.fee);
			}
			return price
		},

		//vip商品总额
		goodsTotalVipPrice() {
			let data = this.goods;
			let price = 0;
			data.forEach(item => {
				let p = accMul(item.vipPrice, item.num);
				price = accAdd(price, p);
			})
			if (this.useDicount) {

				price -= parseFloat(this.canUseDiscount);
			}
			if (this.fee && this.logistics == this.$t('order.sendType')) {
				price += parseFloat(this.fee);
			}
			return price
		},

		//未算所有优惠的商品总额
		houtaiPrice() {
			let data = this.goods;
			let price = 0;
			data.forEach(item => {
				let p = accMul(item.price, item.num);
				price = accAdd(price, p);
			})
			return price
		},
		//未算所有优惠的VIP商品总额
		houtaiVipPrice() {
			let data = this.goods;
			let price = 0;
			data.forEach(item => {
				let p = accMul(item.vipPrice, item.num);
				price = accAdd(price, p);
			})
			console.log(price)
			return price
		},
		//优惠券总额
		totalDicount() {
			let data = this.goods;
			let price = 0;
			data.forEach(item => {
				if (item.canDeductionAmount) {
					let a = accMul(item.num, item.canDeductionAmount)
					price = accAdd(price, a);
				}

			})
			return price
		},
		//未算所有优惠的商品总额减去购物金总额
		dicountResultMoney() {
			let a = this.houtaiPrice - this.totalDicount;
			return a
		},
		//未算所有优惠的VIP商品总额减去购物金总额
		dicountVipResultMoney() {
			let a = this.houtaiVipPrice - this.totalDicount;
			return a
		},


	},

	methods: {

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

		//获取物流方式
		fetchLogisticsTypeInfo() {
			request.logisticsTypeInfo({}, "", res => {
				let data = res.data;
				let array = []
				for (let i = 0; i < data.length; i++) {
					let way = data[i];
					if (way == 'self') {
						let ele = {
							name: this.$t('order.selfType')
						};
						array.push(ele)
					} else if (way == 'send') {
						let ele = {
							name: this.$t('order.sendType')
						};
						array.push(ele)
					}


				}
				this.logisticsTypeArray = array;
				if (array.length > 0) {
					this.logistics = array[0].name;
				}
			})
		},

		fetchAddressList() {
			request.addressList({}, "?pageSize=1000&pageNum=1", res => {
				if (res.data) {
					for (let i = 0; i < res.data.length; i++) {
						let a = res.data[i]
						if (a.isDefault == 1) {
							this.addressData = a;
							break;
						}
					}

					if (res.data.length > 0 && !this.addressData.id) {
						this.addressData = res.data[0];
					}
					if (res.data.length > 0) {
						this.fetchFee();
					}

				}
			})
		},

		codeCheckChange(e) {
			const values = e.detail.value;
		},

		//查找地址
		findAddressClick() {
			this.showFind = !this.showFind;
		},

		chooseAddress(a) {
			this.addressCode = a.postCode;
			this.addressArea = a.address;
			// this.addressArea = a.joinLocation;
			// this.addressProvince = a.province;
			// this.searchAddress = a;
			this.fetchFee();
		},

		//选择一个已保存的地址
		selectAddressClick() {
			const __this = this;
			uni.navigateTo({
				url: '/pages/address/address?needAddress=1',
				events: {
					selectedAddress: function (data) {
						console.log("新的地址", data);
						__this.addressData = data;
						__this.fetchFee();
					},
				},
			})
		},

		//创建订单
		createOrderReady() {
			if (this.logistics == this.$t('order.selfType')) {
				//自提
				if (this.officeInfo.id) {
					this.createOrder()
				} else {
					uni.showToast({
						title: this.$t('order.noStoreTip'),
						icon: 'none'
					})
				}
			} else if (this.logistics == this.$t('order.sendType')) {
				//发货
				if (this.checkAddress()) {
					//先添加地址
					const __this = this;
					if (!this.addressData || !this.addressData.id) {
						let p = {
							consigneeAddressPath: this.addressArea,
							detail: this.userAddressDetai,
							isDefault: this.addressDefault ? 1 : 0,
							mobile: this.userPhone,
							name: this.userName,
							alias: this.userPhonePre,
							postalCode: this.addressCode,
						}

						request.addAddress(p, "", res => {
							__this.addressData.id = res.data;
							__this.createOrder();

						})
					} else {
						this.createOrder()
					}
				}
			}


		},

		createOrder() {
			const __this = this;
			//商城
			if (this.goodsType == 1) {
				let p = {
					isUseCoupon: this.useDicount,
				};
				if (this.addressData.id) {
					p.addressId = this.addressData.id;
				}
				let goods = this.goods;
				let arr = [];
				goods.forEach(item => {
					arr.push({
						goodsId: item.id,
						skuId: item.skuId,
						num: item.num
					})
				})
				p.orderItemBos = arr;
				if (this.logistics == this.$t('order.selfType')) {
					p.sendType = 'SELF';
					p.workroomId = this.officeInfo.id;
				} else if (this.logistics == this.$t('order.sendType')) {
					p.sendType = 'SEND';
				}
				request.createShopOrder(p, "", res => {
					__this.orderSN = res.data.orderSn;
					__this.orderData = res.data;
					if (__this.selectedPay == __this.$t('payway.balance')) {
						__this.showPwd = true;

					} else if (__this.selectedPay == __this.$t('payway.tpCard') || __this.selectedPay == __this.$t('payway.tpMobile') || __this.selectedPay == __this.$t('payway.tpVirtual') || __this.selectedPay == __this.$t('payway.tpBank')) {
						__this.payWithToss()
					} else {
						__this.payWithEasyPay()
					}
				}, error => {
					__this.createOrderFail(error)
				})
			} else if (this.goodsType == 2) {
				//礼包
				let a = this.goods[0];
				let p = "?packageId=" + a.id;
				if (this.addressData.id) {
					p += "&addressId=" + this.addressData.id;
				}
				if (this.logistics == this.$t('order.selfType')) {
					p = p + "&sendType=SELF&workroomId=" + this.officeInfo.id;

				} else if (this.logistics == this.$t('order.sendType')) {
					p = p + "&sendType=SEND";
				}
				request.createGitfOrder({}, p, res => {
					__this.orderSN = res.data.orderSn;
					__this.orderData = res.data;
					if (__this.selectedPay == __this.$t('payway.balance')) {
						__this.showPwd = true;

					} else if (__this.selectedPay == __this.$t('payway.tpCard') || __this.selectedPay == __this.$t('payway.tpMobile') || __this.selectedPay == __this.$t('payway.tpVirtual') || __this.selectedPay == __this.$t('payway.tpBank')) {
						__this.payWithToss()
					} else {
						__this.payWithEasyPay()
					}


				}, error => {
					__this.createOrderFail(error)
				})
			} else if (this.goodsType == 3) {
				//购物车
				let p = {
					isUseCoupon: this.useDicount,
				};
				if (this.addressData.id) {
					p.addressId = this.addressData.id;
				}
				let goods = this.goods;
				let arr = [];
				goods.forEach(item => {
					arr.push(item.id)
				})
				p.cartIds = arr;
				if (this.logistics == this.$t('order.selfType')) {
					p.sendType = 'SELF';
					p.workroomId = this.officeInfo.id;
				} else if (this.logistics == this.$t('order.sendType')) {
					p.sendType = 'SEND';
				}
				request.createCartOrder(p, "", res => {
					__this.orderSN = res.data.orderSn;
					__this.orderData = res.data;
					if (__this.selectedPay == __this.$t('payway.balance')) {
						__this.showPwd = true;

					} else if (__this.selectedPay == __this.$t('payway.tpCard') || __this.selectedPay == __this.$t('payway.tpMobile')) {
						__this.payWithToss()
					} else {
						__this.payWithEasyPay()
					}
				}, error => {
					__this.createOrderFail(error)
				})
			}
		},

		createOrderFail(error) {
			const __this = this;
			if (error.code == 1001) {

				uni.showModal({
					content: __this.$t('payTips.tips1'),
					confirmColor: '#8BC56C',
					confirmText: __this.$t('transfer.tip5'),
					success: function (res) {
						if (res.confirm) {
							uni.navigateTo({
								url: "/pages/loginRegist/forgetPassword?type=changePayPwd"
							})
						} else if (res.cancel) {

						}
					}
				});
			}
		},

		passwrodFinish(pwd) {
			this.showPwd = false;
			this.pay(pwd);
		},

		pay(pwd) {
			const __this = this;
			let p = "?orderSn=" + this.orderSN + "&password=" + pwd;
			request.balancePayOrder({}, p, res => {
				uni.navigateTo({
					url: "/pages/goods/paySucesss?type=" + this.goodsType
				})
			}, error => {
				if (error.code == 1001) {

					uni.showModal({
						content: __this.$t('payTips.tips1'),
						confirmColor: '#8BC56C',
						confirmText: __this.$t('transfer.tip5'),

						success: function (res) {
							if (res.confirm) {
								uni.navigateTo({
									url: "/pages/loginRegist/forgetPassword?type=changePayPwd"
								})
								__this.showPwd = true;
							} else if (res.cancel) {

							}
						}
					});
				} else if (error.code == 1002) {
					uni.showModal({
						content: __this.$t('payTips.tips2'),
						confirmColor: '#8BC56C',
						cancelText: __this.$t('payTips.tips4'),
						confirmText: __this.$t('payTips.tips3'),
						success: function (res) {
							__this.showPwd = true;
							if (res.confirm) {

							} else if (res.cancel) {
								uni.navigateTo({
									url: "/pages/loginRegist/forgetPassword?type=changePayPwd"
								})
							}
						}
					});
				}
			})
		},

		//检查地址
		checkAddress() {
			if (!this.selectedPay) {
				uni.showToast({
					title: this.$t('order.payWayTips'),
					icon: 'none'
				})
				return false;
			}

			if (this.addressData && this.addressData.id) {
				console.log("true")
				return true;
			} else {
				if (!this.userName) {
					uni.showToast({
						title: this.$t('order.recipientAddressNamePlacholder'),
						icon: 'none'
					})
					return false;
				}
				if (!this.userPhonePre) {
					uni.showToast({
						title: this.$t('address.noPhonePre'),
						icon: 'none'
					})
					return false;
				}
				if (!this.userPhone) {
					uni.showToast({
						title: this.$t('order.recipientPhonePlacholder'),
						icon: 'none'
					})
					return false;
				}
				if (!this.addressArea) {
					uni.showToast({
						title: this.$t('address.noAddressAreaTips'),
						icon: 'none'
					})
					return false;
				}
				if (!this.userAddressDetai) {
					uni.showToast({
						title: this.$t('order.recipientAddressDetailPlacolder'),
						icon: 'none'
					})
					return false;
				}

				return true;


			}

		},

		defaultChange(e) {
			this.addressDefault = e.detail.value;
		},

		//获取支付方式
		fetchPayWay() {
			request.payWay({}, "", res => {
				let ar = [];
				if (res.data) {
					for (var index = 0; index < res.data.length; index++) {
						var element = res.data[index];
						if (element == 'balance') {
							ar.push(this.$t('payway.balance'))
						} else if (element == 'toss' || element == 'tpCard') {
							ar.push(this.$t('payway.tpCard'))
						} else if (element == 'tpMobile') {
							ar.push(this.$t('payway.tpMobile'))
						} else if (element == 'easypay') {
							ar.push(this.$t('payway.easypay'))
						} else if (element == 'epBank') {
							ar.push(this.$t('payway.epBank'))
						} else if (element == 'tpVirtual') {
							ar.push(this.$t('payway.tpVirtual'))
						} else if (element == 'tpBank') {
							ar.push(this.$t('payway.tpBank'))
						}
						else if (element == 'epVirtual') {
							ar.push(this.$t('payway.epVirtual'))
						}
						else if (element == 'epMobile') {
							ar.push(this.$t('payway.epMobile'))
						}
					}
				}
				this.payWayArray = ar

				if (this.payWayArray.length == 1) {
					this.selectedPayWay(this.payWayArray[0])
				}
			})
		},

		//个人抵扣券
		fetchDicount() {
			request.walletInfo({}, "", res => {
				let data = res.data;
				if (data.coupon > this.totalDicount) {
					this.canUseDiscount = this.totalDicount
				} else {
					this.canUseDiscount = data.coupon
				}
				this.info = data;
			})
		},

		//选择支付方式
		selectedPayWay(item) {
			this.selectedPay = item;
		},

		//使用抵扣券
		userDiscountClick() {
			this.useDicount = true;
			// if (this.info.coupon)
			// uni.showToast({
			// 	title:"",
			// 	icon:"none"
			// })
		},

		//放弃使用抵扣券
		giveUpClick() {
			this.useDicount = false;
		},

		//查询运费
		fetchFee() {
			let addressId = "";
			if (this.addressCode) {
				addressId = this.addressCode;
			} else if (this.addressData.postalCode) {
				addressId = this.addressData.postalCode;
			}
			request.shippingFee({}, "?postalCode=" + addressId, res => {
				this.fee = res.data
			})
		},

		closePwd() {
			this.showPwd = false;
		},

		//物流选择
		logisticsRadio(e) {
			console.log(e)
			if (e == this.$t('order.selfType')) {

			} else {

			}
		},

		//选择工作室
		chooseOfficeClick() {
			const __this = this;
			uni.navigateTo({
				url: "/pages/promotion/store?type=2",
				events: {
					acceptOfficeInfo: function (data) {
						console.log(data)
						__this.officeInfo = data;
					},
				}
			})
		},

		//easyPay
		payWithEasyPay() {
			console.log("easypay start");
			let payType = 1;
			if (this.selectedPay == this.$t('payway.easypay')) {
				payType = 1;
			} else if (this.selectedPay == this.$t('payway.epBank')) {
				payType = 2;
			} else if (this.selectedPay == this.$t('payway.epVirtual')) {
				payType = 3;
			} else if (this.selectedPay == this.$t('payway.epMobile')) {
				payType = 4;
			}
			let p = "?orderSn=" + this.orderSN + "&payType=" + payType
			request.easypayInfo({}, p, res => {
				if (res.data) {
					//window.open(res.data);
					// #ifdef APP-PLUS
					plus.runtime.openURL(res.data)
					// #endif
					// #ifdef WEB
					window.location.href = res.data;
					// #endif

				} else {
					uni.showToast({
						icon: "none",
						title: 'fail'
					})
				}
			})
		},

		//toss支付
		payWithToss() {
			console.log("toss pay start");
			// 根据选择的支付方式设置payType参数
			let payType = 5; // 默认TossPay卡支付
			if (this.selectedPay == this.$t('payway.tpMobile')) {
				payType = 6; // TossPay手机支付
			} else if (this.selectedPay == this.$t('payway.tpVirtual')) {
				payType = 7; // TossPay虚拟账户支付
			} else if (this.selectedPay == this.$t('payway.tpBank')) {
				payType = 8; // TossPay银行转账支付
			}

			// 获取当前token
			let token = getApp().globalData.token || '';

			// 构建toss支付页面的URL
			let tossPayUrl = `/pages/goods/tossPayment?orderSN=${this.orderSN}&payType=${payType}&token=${encodeURIComponent(token)}`;
			// #ifdef APP-PLUS
			// 对于APP环境，需要使用完整的URL或特殊处理

			plus.runtime.openURL(ENV_CONFIG.hostUrl + "/#" + tossPayUrl);
			// #endif

			// #ifdef WEB
			// WEB环境下继续使用uni.navigateTo
			uni.navigateTo({
				url: tossPayUrl
			});
			// #endif
		},


		//toss支付
		closeToss() {
			this.showTossPay = false;
		},

		// 生成随机字符串
		generateRandomString() {
			return window.btoa(Math.random()).slice(0, 20);
		},

		closeWebToss() {
			this.showWebTossPay = false;
		},

	}
}
</script>

<style scoped>
.gap-view {
	height: 10px;
	background-color: #eeeeee;
}

.gap-view2 {
	height: 30px;

}

.uni-section ::v-deep .uni-section-header__decoration {
	background-color: #F0484D !important;
}

.section-one {
	margin-top: -96rpx;
}

.item-content-v {
	display: flex;
	align-items: center;
	justify-content: space-between;
	height: 36px;
	padding: 10px;
}


.input-v {
	border: 1px #EFEFEF solid;
	height: 26px;
	padding: 5px;
	width: 270px;
	border-radius: 4px;
}

.address-input-v {
	border: 1px #EFEFEF solid;
	height: 26px;
	padding: 5px;
	width: 270px;
	background-color: #EFEFEF;
	border-radius: 4px;
}

.input-v2 {
	display: flex;
	align-items: center;
	width: 282px;
	height: 36px;
}

.input-v3 {
	border: 1px #EFEFEF solid;
	height: 26px;
	width: 246px;
	padding: 5px;
	border-radius: 4px;
}

.input-v4 {
	height: 48px;
	width: 282px;
}

.input-v5 {
	height: 48px;
	width: 282px;
	display: flex;
	justify-content: space-between;
	align-items: center;
}


.aite-v {
	width: 36px;
	text-align: center;
}

.name-text {
	color: #333333;
	font-size: 15px;
}

.name-input {
	text-align: right;
	height: 26px;
	font-size: 16px;
	width: 270px;
}

.email-input {
	text-align: right;
	height: 26px;
	font-size: 16px;
	width: 236px;
}

.input-v6 {
	border-radius: 4px;
	margin-left: 10px;
	padding: 5px;
	border: 1px #EFEFEF solid;
}

.address-input-v2 {
	border-radius: 4px;
	margin-left: 10px;
	padding: 5px;
	border: 1px #EFEFEF solid;
	background-color: #EFEFEF;
}

.input-phone {
	text-align: right;
	height: 26px;
	font-size: 16px;
	width: 187px;
}

.data-select ::v-deep .uni-select {
	text-align: right;
	font-size: 15px;
	height: 38px !important;
}

.same-bbtn {
	color: #346AFF;
	font-size: 14px;
}

.find-address-btn {
	text-align: center;
	color: #346AFF;
	height: 36px;
	line-height: 36px;
	border: 1px #346AFF solid;
	border-radius: 4px;
	flex-grow: 1;
	font-size: 16px;
}


.input-address {
	text-align: right;
	height: 26px;
	font-size: 16px;
	width: 187px;
}

.input-v10 {
	border: 1px #EFEFEF solid;
	height: 26px;
	border-radius: 4px;
	width: 100%;
	padding: 5px;
}

.input-v11 {
	height: 36px;
	display: flex;
	width: 100%;
	flex-direction: row-reverse;
	align-items: center;
}

.code-text {
	font-size: 16px;
	color: #346AFF;
}

.code-tip-view {
	background-color: rgba(247, 12, 17, 0.03);
	display: flex;
	align-items: center;
	padding: 10px;
}

.text4 {
	margin-left: 10px;
	color: #999999;
	font-size: 16px;
}

.goods-v {
	display: flex;
	padding: 10px;
}

.goods-image {
	border-radius: 5px;
	width: 90px;
	height: 90px;
	flex-shrink: 0;
}

.goods-info-v {
	margin-left: 5px;
	flex-grow: 1;
	display: flex;
	flex-direction: column;
	justify-content: space-between;

}

.goods-name {
	font-size: 15px;
	color: #000000;
}

.goods-sku {
	font-size: 15px;
	color: #999999;
}

.goods-price {
	font-size: 16px;
	color: #333333;
}

.pay-v {

	padding: 15px;
	border-bottom: 1px #EFEFEF solid;

}

.pay-content-v {
	display: flex;
	align-items: center;
}

.radio-image {
	width: 18.5px;
	height: 18.5px;
}

.pay-type-image {
	margin-left: 15px;
	width: 24px;
	height: 24px;
}

.pay-type-image2 {
	margin-left: 15px;
	width: 24px;
	height: 18px;
}

.pay-text {
	font-size: 16px;
	color: #333333;
	margin-left: 15px;
}

.pay-tips {
	margin-top: 12px;
	color: #999999;
	font-size: 14px;
	margin-left: 72px;
}

.money-v {
	display: flex;
	padding: 15px;
	height: 36px;
	align-items: center;
	border-bottom: 1px #EFEFEF solid;
	justify-content: space-between;
}

.money-left-title {
	color: #333333;
	font-size: 15px;
}

.money-right-title {
	color: #333333;
	font-size: 16px;
	font-weight: bold;
}

.money-right-title2 {
	color: #A3A3A3;
	font-size: 16px;
}

.money-right-title3 {
	color: #8BC56C;
	font-size: 18px;
	font-weight: bold;
}

.money-left-title2 {
	color: #333333;
	font-size: 15px;
	font-weight: bold;
}

.term-view {
	display: flex;
	height: 26px;
	align-items: center;
	padding: 15px;
}

.term-text1 {
	font-size: 16px;
	color: #333333;
	font-weight: bold;
	margin-left: 10px;
}

.term-view2 {
	padding: 15px;
	background-color: rgba(247, 12, 17, 0.03);
	border-bottom: 1px solid #EFEFEF;
}

.term-view3 {
	margin-top: 10px;
	display: flex;
	align-items: center;
}

.term-text2 {

	color: #999999;
	font-size: 14px;
}

.term-text3 {
	margin-top: 10px;
	color: #999999;
	font-size: 14px;
}

.pay-btn {
	margin-top: 20px;
	height: 45px;
	border-radius: 2px;
	line-height: 45px;
	width: calc(100vw - 20px);
	margin-left: 10px;
	background-color: #8BC56C;
	color: white;
	text-align: center;
	font-size: 18;
	font-weight: bold;
}

.address-item-content-v {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 15px;
}

.addres-label-image {
	width: 24px;
	height: 24px;
	flex-shrink: 0;
}

.arrow-right {
	flex-shrink: 0;
	width: 16px;
	height: 16px;
}

.address-left-v {
	display: flex;
	align-items: center;
}

.address-info-v {
	margin-left: 10px;
	margin-right: 10px;
}

.address-title-v {
	color: #333333;
	font-size: 14px;
	font-weight: bold;
}

.address-user-info {
	font-size: 14px;
	color: #999999;
}

.goods-price-num-v {
	display: flex;
	align-items: center;
}

.shu {
	width: 1px;
	height: 14px;
	background-color: #D8D8D8;
	margin-left: 8px;
	margin-right: 8px;
}

.goods-num {
	font-size: 12;
	color: #999999;
}

.goods-vvvv {
	border: 1px solid #EFEFEF;
	background-color: rgba(249, 250, 255);
	margin-left: 15px;
	margin-right: 15px;
	margin-bottom: 15px;
	border-radius: 8px;

}

.goods-header-v {
	display: flex;
	align-items: center;
	justify-content: space-between;
	height: 36px;
	border-bottom: 1px solid #EFEFEF;
	padding-left: 16px;
	padding-right: 16px;
}

.goods-send-type {
	padding-left: 16px;
	padding-right: 16px;
	height: 36px;
	text-align: center;
	border-bottom: 1px solid #EFEFEF;
	color: #999999;
	font-size: 14px;
	line-height: 36px;
}

.goods-from-text {
	color: #333333;
	font-size: 15px;
	font-weight: 500;
}

.goods-cost {
	color: #666666;
	font-size: 14px;
}

.disocunt-v {
	display: flex;
	height: 38px;
	background: linear-gradient(96deg, #ECEEFB 4%, #FCE6E8 50%, #FFF6F1 76%, #FCE9E2 99%);
	margin-bottom: 10px;
}

.dicount-left-v {
	flex-shrink: 0;
	height: 38px;
	padding-left: 5px;
	padding-right: 7px;
	background-image: url('/static/discount_back.png');
	background-size: cover;
	background-repeat: no-repeat;
	background-position: center;
	text-align: center;

}

.dicount-left-text1 {
	line-height: 38px;
	font-size: 10px;
	color: white;
}

.dicount-left-text2 {
	line-height: 38px;
	font-size: 17px;
	color: white;
}

.dicount-right-v {
	flex-grow: 1;
	padding-left: 15px;
	padding-right: 10px;
	height: 38px;
	display: flex;
	align-items: center;
	justify-content: space-between;
}

.dicount-detail {
	font-size: 12px;
	color: #3D3D3D;
}

.dicount-op-v {
	flex-shrink: 0;
	display: flex;
	align-items: center;
}

.give-up-btn {
	color: #8BC56C;
	font-size: 10px;
	padding-left: 10px;
	padding-right: 10px;
	height: 38px;
	line-height: 38px;
}

.user-dicount-btn {
	width: 60px;
	height: 20px;
	margin-left: 10px;
	text-align: center;
	line-height: 20px;
	color: white;
	font-size: 10px;
	border-radius: 2px;
	background-color: #8BC56C;
}

.toss-pay-view {
	padding: 20px;
}

.toss-pay-btn {
	margin-top: 20px;
	height: 45px;
	border-radius: 2px;
	line-height: 45px;
	width: 300px;
	background-color: #8BC56C;
	color: white;
	text-align: center;
	font-size: 18;
	font-weight: bold;
}


.logistics-view {
	height: 72px;
	display: flex;
	align-items: center;
}

.logistics-radio {
	padding-left: 17px;
	height: 72px;
	background-color: white;
}

.logistics-radio-selected {
	padding-left: 17px;
	background-color: #8BC56C10;
	height: 72px;
}

.office {
	height: 56px;
	background-color: white;
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding-left: 15px;
	padding-right: 15px;
}

.office-item-v {
	display: flex;
	align-items: center;
}


.office-image {
	width: 24px;
	height: 24px;
	flex-shrink: 0;
}

.choose-office-text {
	color: #333333;
	font-size: 14px;
	font-weight: 700;
	margin-left: 10px;
}

.office2 {

	background-color: white;
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 15px;
}

.office2-detail-v {
	margin-left: 10px;
}

.office2-name {
	color: #333333;
	font-size: 14px;
	font-weight: 700;
}

.office2-address {
	font-size: 14px;
	color: #999999;
}

.decoration {
	background-color: #8BC56C;
}

.section-view {
	height: 40px;
	display: flex;
	align-items: center;
}

.shuline {
	height: 12px;
	width: 3px;
	background-color: #8BC56C;
	margin-left: 10px;
	border-radius: 1px;
}

.section-normal-tiel {
	font-size: 17px;
	margin-left: 5px;
}
</style>