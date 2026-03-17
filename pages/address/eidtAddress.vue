<template>
	<view>
		<!-- 名称 -->
		<!-- <view class="item-content-v">
			<view class="name-text">{{$t('order.recipientName')}}</view>
			<view class="input-v">
				<input :placeholder="nameP" class="name-input" v-model="name1"/>
			</view>
		</view> -->
		<!-- 电子邮件 -->
		<!-- <view class="item-content-v">
			<view class="name-text">{{$t('order.recipientEmail')}}</view>
			<view class="input-v2">
				<view class="input-v3">
					<input :placeholder="emailP" class="email-input" v-model="email"/>
				</view>
				<view class="aite-v">@</view>
			</view>
		</view>
		
		<view class="item-content-v">
			<view class="name-text"></view>
			<view class="input-v4">
				<uni-data-select placement="top" class="data-select" placeholder="" v-model="emailSub"
					:localdata="emailSubData"></uni-data-select>
			</view>
		</view> -->

		<!-- 电话号码 -->
		<!-- <view class="item-content-v">
			<view class="name-text">{{$t('order.recipientPhone')}}</view>
			<view class="input-v5">
				<uni-data-select placement="top" class="data-select" placeholder="" v-model="phonePre1"
					:localdata="phonePreData"></uni-data-select>
				<view class="input-v6">
					<input class="input-phone" :placeholder="phoneP" v-model="phone1"/>
				</view>
			</view>
		</view>
		<view class="gap-view"></view> -->
		<!-- <uni-section :title="$t('order.recipientAddressTitle')" type="line" titleColor="#000" titleFontSize="17px">
			<template v-slot:right>
				<view class="same-bbtn" @click="sameClick">{{$t('order.recipientAddressSame')}}</view>
			</template>
		</uni-section> -->
		<!-- 收件人 -->
		<view class="item-content-v">
			<view class="name-text">{{$t('order.recipientAddressName')}}</view>
			<view class="input-v">
				<input :placeholder="addressP" class="name-input" v-model="name2" />
			</view>
		</view>

		<!-- 电话号码 -->
		<view class="item-content-v">
			<view class="name-text">{{$t('order.recipientPhone')}}</view>
			<view class="input-v5">
				<uni-data-select placement="bottom" class="data-select" placeholder="" v-model="phonePre2"
					:localdata="phonePreData"></uni-data-select>
				<view class="input-v6">
					<input class="input-phone" :placeholder="phoneP" v-model="phone2" />
				</view>
			</view>
		</view>

		<!-- 查找地址 -->
		<!-- <view class="item-content-v">
			<view class="name-text">{{$t('order.recipientAddress')}}</view>
			<view class="input-v5">
				<view class="find-address-btn" @click="findAddressClick">{{$t('order.recipientFindAddress')}}</view>
				<view class="address-input-v2">
					<input class="input-phone" disabled v-model="addressProvince" />
				</view>
			</view>
		</view> -->

		<view class="item-content-v">
			<view class="name-text">{{$t('order.recipientAddress')}}</view>
			<view class="input-v5">
				<view class="find-address-btn" @click="findAddressClick">{{$t('order.recipientFindAddress')}}</view>
				<view class="address-input-v2">
					<input class="input-phone" disabled v-model="addressCode" />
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
		<view class="item-content-v222">
			<view class="name-text"></view>
			<view class="input-v3243">
				<textarea :placeholder="addressDetailP" class="name-input2" v-model="addressDetail" />
			</view>
		</view>

		<!-- 是否默认地址 -->
		<view class="item-content-v">
			<view class="name-text">{{$t('order.recipientAddressDefault')}}</view>
			<switch color="#8BC56C" @change="switchChange" :checked="defaultLabel"></switch>
		</view>


		<view class="footer" @click="addAddressClick">
			<text>{{$t('confirm.confirm12323')}}</text>
		</view>

		<view class="footer2" @click="deleteClick" v-if="type == 'edit'">
			<text>{{$t('address.deleteAddress')}}</text>
		</view>

		<findAddress :showFindAddress="showFind" @chooseAddress="chooseAddress"></findAddress>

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
	</view>
</template>

<script>
	import request from '@/common/request.js';
	import findAddress from '@/components/findAddress.vue';

	export default {
		data() {
			return {
				value: '',
				nameP: this.$t('order.recipientNamePlacholder'),
				emailP: this.$t('order.recipientEmailPlacholder'),
				chooseP: this.$t('order.recipientChoosePlacholder'),
				phoneP: this.$t('order.recipientPhonePlacholder'),
				addressP: this.$t('order.recipientAddressNamePlacholder'),
				addressDetailP: this.$t('order.recipientAddressDetailPlacolder'),
				addressTipP: this.$t('order.recipientAddressTips'),
				codeTipP: this.$t('order.recipientCustomsCodePlacholder'),
				subvalue: "",
				codeCheck: false,
				emailSubData: [{
						text: 'google.com',
						value: 0,
					},
					{
						text: 'qq.com',
						value: 1,
					}
				],

				phonePreData: [{
						text: '+86',
						value: '+86',
					},
					{
						text: '+82',
						value: '+82',
					}
				],
				addressArea: "", //地址地区
				addressProvince: "", //省
				addressCode: "", //邮政编码
				showFind: false,
				name1: "",
				name2: "",
				phone1: "",
				phone2: "",
				emailSub: "",
				email: "",
				phonePre1: "",
				phonePre2: "",
				addressDetail: "",
				defaultLabel: false,
				type: "add",

				editAddress: {},

				searchAddress: {},
				forApp: false,
				
				delt: 1,
			}
		},

		components: {
			findAddress,
		},

		onLoad(options) {

			this.type = options.type;
			if (options.forApp) {
				this.forApp = true;
				getApp().globalData.token = options.token;
				if (options.type == 'edit') {
					let d = JSON.parse(options.address);
					this.editAddress = d;
					this.phone2 = d.mobile;
					this.name2 = d.name;
					this.phonePre2 = d.alias;
					this.addressArea = d.consigneeAddressPath;
					this.addressDetail = d.detail;
					this.defaultLabel = d.isDefault == 1 ? true : false;
					this.addressCode = d.postalCode;
				}
			} else {
				if (options.type == 'edit') {
					const eventChannel = this.getOpenerEventChannel();
					const __this = this;
					eventChannel.on('addressInfo', function(data) {
						let d = data.data;
						__this.editAddress = d;
						__this.phone2 = d.mobile;
						__this.name2 = d.name;
						__this.phonePre2 = d.alias;
						__this.addressArea = d.consigneeAddressPath;
						__this.addressDetail = d.detail;
						__this.defaultLabel = d.isDefault == 1 ? true : false;
						__this.addressCode = d.postalCode
					})
				}
			}
		},

		onReady() {
			if (this.type == 'add') {
				uni.setNavigationBarTitle({
					title: this.$t('address.title3')
				})
			} else if (this.type == 'edit') {
				uni.setNavigationBarTitle({
					title: this.$t('address.title2')
				})
			}

		},
		methods: {
			closeDaumPostcode() {
				this.showKakaoAddressView = false;
			},

			chooseAddress(a) {
				console.log(a);
				this.addressCode = a.postCode;
				this.addressArea = a.address;
				this.delt += 1;
				// this.addressArea = a.joinLocation;
				// this.searchAddress = a;
				// this.addressProvince = a.province
				// this.addressArea = a.city + a.dong;

			},

			findAddressClick() {

				this.showFind = !this.showFind;
			},

			kakaoAddress() {
				uni.navigateTo({
					url: "/pages/address/kakaoAddressFind"
				})

			},

			sameClick() {
				this.name2 = this.name1;
				this.phone2 = this.phone1;
				this.phonePre2 = this.phonePre1
			},

			switchChange(e) {
				this.defaultLabel = e.detail.value;
			},

			addAddressClick() {
				if (!this.name2) {
					uni.showToast({
						title: this.addressP,
						icon: 'none'
					})
					return;
				}
				if (!this.phonePre2) {
					uni.showToast({
						title: this.$t('address.noPhonePre'),
						icon: 'none'
					})
					return;
				}
				if (!this.phone2) {
					uni.showToast({
						title: this.phoneP,
						icon: 'none'
					})
					return;
				}
				if (!this.addressArea) {
					uni.showToast({
						title: this.$t('address.noAddressAreaTips'),
						icon: 'none'
					})
					return;
				}
				if (!this.addressDetail) {
					uni.showToast({
						title: this.addressDetailP,
						icon: 'none'
					})
					return;
				}

				let p = {
					consigneeAddressPath: this.addressArea,
					detail: this.addressDetail,
					isDefault: this.defaultLabel ? 1 : 0,
					mobile: this.phone2,
					name: this.name2,
					alias: this.phonePre2,
					postalCode: this.addressCode,
				}
				const __this = this;
				
				
				
				if (this.type == 'add') {
					request.addAddress(p, "", res => {
						uni.showToast({
							title: this.$t('address.addSuccess'),
							icon: 'success'
						})
						
						setTimeout(function() {
							if (__this.forApp) {
								__this.$uWeb.postMessage({
									data: {
										action: "goBack",
										params: __this.delt,
									},
								});
							} else {
								uni.navigateBack({
									delta:__this.delt,
								})
							}
						}, 1500);

					})
				} else if (this.type == 'edit') {
					p.id = this.editAddress.id;
					request.editAddress(p, "", res => {
						uni.showToast({
							title: this.$t('address.editSuccess'),
							icon: 'success'
						})
						console.log(this.delt);
						setTimeout(function() {
							if (__this.forApp) {
								__this.$uWeb.postMessage({
									data: {
										action: "goBack",
										params: __this.delt,
									},
								});
							} else {
								uni.navigateBack({
									delta:__this.delt,
								})
								
							}
						}, 1500);

					})
				}
			},

			//删除地址
			deleteClick() {
				const __this = this;
				request.deleteAddress({}, '?id=' + this.editAddress.id, res => {
					uni.showToast({
						title: __this.$t('address.deleteSuccess'),
						icon: 'success'
					})

					setTimeout(function() {
						if (__this.forApp) {
							__this.$uWeb.postMessage({
								data: {
									action: "goBack",
									params: __this.delt,
								},
							});
						} else {
							uni.navigateBack({
								delta:__this.delt,
							})
						}
					}, 1500);
				})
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

	.item-content-v222 {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 66px;
		padding: 10px;
	}


	.input-v {
		border: 1px #EFEFEF solid;
		height: 26px;
		padding: 5px;
		width: 270px;
		border-radius: 4px;
	}

	.input-v3243 {
		border: 1px #EFEFEF solid;
		height: 56px;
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

	.name-input2 {
		height: 46px;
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

	.footer {
		height: 40px;
		margin-top: 80px;
		background-color: #8BC56C;
		color: #FFFFFF;
		border-radius: 8px;
		text-align: center;
		line-height: 40px;
		font-size: 16px;
		margin-left: 15px;
		width: calc(100vw - 30px);
	}

	.footer2 {
		height: 40px;
		margin-top: 30px;
		background-color: #EFEFEF;
		color: #8BC56C;
		border-radius: 8px;
		text-align: center;
		line-height: 40px;
		font-size: 16px;
		margin-left: 15px;
		width: calc(100vw - 30px);
	}
</style>