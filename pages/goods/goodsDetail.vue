<template>
	<view class="content">
		<!-- 轮播图 -->
		<view class="uni-margin-wrap" style="position: relative;">
			<swiper class="swiper" @click="previewImages(goodsData.photoImgOssUrlList)" @change="swiperchange">
				<swiper-item v-for="(item, index ) in goodsData.photoImgOssUrlList" :key="index">
					<view class="swiper-item">
						<image :src="item" mode="aspectFill">
						</image>
					</view>
				</swiper-item>
			</swiper>
			<view class="swiper-number-v">{{swipernumber}}</view>
		</view>
		<!-- 轮播图结束 -->
		
		<view class="p-n-box">
			<view class="goods-name">{{ goodsData.goodsName }}</view>
			<view class="goods-name2" v-if="goodsData.indexDes">{{goodsData.indexDes}}</view>
			<view class="price-vv" v-if="userInfo.membershipLevel >= 1 && goodsData.vipPrice">
				<!-- <view class="goods-price">{{ formatCurrency(goodsData.vipPrice)}}{{$t('orderDetail.yuan')}}<text
						class="price">{{formatCurrency(goodsData.price)}}{{$t('orderDetail.yuan')}}</text></view>
				<view class="sale-c">{{$t('home.saleCount')}}{{goodsData.saleCount}}</view> -->
				
				<view class="goods-price">{{ formatCurrency(goodsData.vipPrice)}}{{$t('orderDetail.yuan')}}</view>
				<view class="sale-c">{{$t('home.saleCount')}}{{goodsData.saleCount}}</view>
			</view>

			<view class="price-vv" v-else>
				<view class="goods-price">{{ formatCurrency(goodsData.price)}}{{$t('orderDetail.yuan')}}</view>
				<view class="sale-c">{{$t('home.saleCount')}}{{goodsData.saleCount}}</view>
			</view>
			
			<!-- <view class="pv-text">{{goodsData.pv ? formatCurrency(goodsData.pv) : 0}}PV</view> -->

		</view>
		<view class="gap-v"></view>
		<!-- 抵扣券 -->
		<view class="disocunt-v" v-if="goodsData.canDeductionAmount > 0">
			<view class="dicount-left-v"> <text class="dicount-left-text1"></text><text
					class="dicount-left-text2">{{formatCurrency(goodsData.canDeductionAmount)}}</text> </view>
			<view class="dicount-right-v">
				<!-- <view class="dicount-detail" v-if="userInfo.membershipLevel >= 1 && goodsData.vipPrice">
					{{$t('order.discountInLeft')}}{{ formatCurrency(goodsData.vipPrice)}}-{{formatCurrency(goodsData.canDeductionAmount)}}={{formatCurrency(dicountVipResultMoney)}}{{$t('mine.yuan')}}
				</view>
				<view class="dicount-detail" v-else>
					{{$t('order.discountInLeft')}}{{ formatCurrency(goodsData.price)}}-{{formatCurrency(goodsData.canDeductionAmount)}}={{formatCurrency(dicountResultMoney)}}{{$t('mine.yuan')}}
				</view> -->
				<view class="dicount-detail" >
					{{$t('order.discountInLeft2')}}
				</view>
				
				<view class="dicount-op-v">

				</view>
			</view>
		</view>

		<!-- 配送费 -->
		<view class="fee-view">
			<view class="fee-title">{{$t('goodsDetail.text2')}}</view>
			<view class="fee-detail-view">
				<!-- <view class="fee-text">{{feeC.defaultShippingFee}}{{$t('mine.yuan')}}</view> -->
				<view class="fee-item-view" v-for="(item, index) in feeC.specialShippingFee" :key="index">
					<view class="fee-text">{{formatCurrency(item.shippingFee)}}{{$t('mine.yuan')}}</view>
					<view class="fee-address-view">
						<block v-for="(item2, index2) in item.locations" :key="index2">
							<view class="fee-text2" >{{item2}}</view>
							<view class="shuline" v-if="index2 < item.locations.length - 1"></view>
						</block>

					</view>
				</view>
				
				<view class="delivery-view">
					<image src="../../static/grren_car.png" class="car-image"></image>
					<view class="delivery-text">{{$t('goodsDetail.text3')}}{{getFutureDate}}{{$t('goodsDetail.text4')}}</view>
				</view>
			</view>
		</view>

		<view class="table-v" v-if="basicInfo.length > 0">
			<view class="basic-v">{{$t('home.basicInfo')}}</view>
			<uni-table border stripe emptyText="">
				<uni-tr>
					<!-- <uni-th align="center">{{$t('orderDetail.tableTitle1')}}</uni-th>
					<uni-th align="center"></uni-th> -->
				</uni-tr>
				<block v-for="(item, index) in basicInfo">
					<!-- 表格数据行 -->
					<uni-tr>
						<uni-th width="100" align="center">{{item.name}}</uni-th>
						<uni-td>{{item.value}}</uni-td>
					</uni-tr>
				</block>
			</uni-table>
		</view>

		<!-- 商品详情 -->
		<view class="xiangiqng">
			<rich-text :nodes="goodsData.goodsContent"></rich-text>
		</view>
		<view class="gap-v"></view>
		<view class="privicy-view" @click="toAgreementClick">
			<view class="privicy-text">{{$t('goodsDetail.text1')}}</view>
			<image src="../../static/arrow-right.png" class="arrow-image"></image>
		</view>

		<!-- 页面填充 -->
		<view style="width: 100%;height: 100px;display: inline-block;"></view>
		<!-- 商品导航开始 -->

		<view class="op-v">
			<view class="op-left-v ">
				<image src="../../static/detail-home-icon.png" class="op-image" @click="toHome"></image>
				<image src="../../static/detail-cart-icon.png" class="op-image2" @click="toCart"></image>
			</view>
			<view class="op-right-v ">
				<view @click="createorder" v-if="type == 3" class="buy-btn">{{ $t('orderDetail.buyNow2')}}</view>
				<view @click="createorder" v-else class="buy-btn">{{ $t('orderDetail.buyNow')}}</view>
				<view class="add-cart-btn" v-if="type == 1" @click="addToCardClick">{{$t('orderDetail.addCart')}}</view>

			</view>
		</view>
		<!-- 购买弹窗 -->

		<uni-popup ref="popup" type="bottom">
			<view class="pop-view ">
				<block v-for="(item, index) in skuList" :key="index">
					<uni-data-select placement="top" class="pop-select" :placeholder="item.k" v-model="item.value"
						:localdata="item.v" @change="change"></uni-data-select>
				</block>

				<scroll-view scroll-y="true" class="scroll-Y">
					<block v-for="(item, index) in tempGoods" :key="index">
						<view class="pop-goods-v">
							<view class="pop-goods-one-v">
								<view class="pop-goods-name">{{goodsData.goodsName}}({{item.skuSpecDetail}})</view>
								<uni-icons type="closeempty" size="20" @click="deleteGoods(item.id)"></uni-icons>
							</view>

							<view class="pop-goods-two-v">
								<uni-number-box v-model="item.num" integer :min="1" :disabled="type == 2 || type == 3" background="#fff" color="#333333"
									@change="goodsCountChange" />
								<view class="pop-goods-item-price"
									v-if="userInfo.membershipLevel >= 1 && item.totalVipPrice">
									{{formatCurrency(item.totalVipPrice)}}{{$t('orderDetail.yuan')}}
								</view>
								<view class="pop-goods-item-price" v-else>
									{{formatCurrency(item.totalPrice)}}{{$t('orderDetail.yuan')}}
								</view>
							</view>

						</view>
						<view class="pop-gap"></view>
					</block>


				</scroll-view>
				<view class="pop-price-view">

					<view class="pop-price">{{$t('orderDetail.orderPrice')}}</view>
					<view class="pop-price2" v-if="userInfo.membershipLevel >= 1 && orderVipPrice">
						{{formatCurrency(orderVipPrice)}}{{$t('orderDetail.yuan')}}
					</view>
					<view class="pop-price2" v-else>{{formatCurrency(orderPrice)}}{{$t('orderDetail.yuan')}}</view>
				</view>
				<view class="pop-order-op-v">
					<view class="pop-cart" @click="mutilAddToCart">{{$t('orderDetail.addCart')}}</view>
					<view class="pop-buy" v-if="type == 3" @click="createOrderClick">{{ $t('orderDetail.buyNow2')}}</view>
					<view class="pop-buy" v-else @click="createOrderClick">{{$t('orderDetail.buyNow')}}</view>
				</view>
			</view>
		</uni-popup>

		<!-- 单规格用 -->
		<uni-popup ref="popupNoSku" type="bottom">
			<view class="pop-view ">

				<view class="pop-goods-v">
					<view class="pop-goods-one-v">
						<view class="pop-goods-name">{{goodsData.goodsName}}</view>
						<uni-icons size="20"></uni-icons>
					</view>

					<view class="pop-goods-two-v">
						<uni-number-box v-model="goodsData.num" integer :min="1" :disabled="type == 2 || type == 3" background="#fff" color="#333333"
							@change="singleGoodsCountChange" />
						<view class="pop-goods-item-price"
							v-if="userInfo.membershipLevel >= 1 && goodsData.totalVipPrice">
							{{formatCurrency(goodsData.totalVipPrice)}}{{$t('orderDetail.yuan')}}
						</view>
						<view class="pop-goods-item-price" v-else>
							{{formatCurrency(goodsData.totalPrice)}}{{$t('orderDetail.yuan')}}
						</view>
					</view>
				</view>
				<view class="pop-gap"></view>


				<view class="pop-price-view">
					<view class="pop-price">{{$t('orderDetail.orderPrice')}}</view>
					<view class="pop-price2" v-if="userInfo.membershipLevel >= 1 && orderVipPrice">
						{{formatCurrency(orderVipPrice)}}{{$t('orderDetail.yuan')}}
					</view>
					<view class="pop-price2" v-else>{{formatCurrency(orderPrice)}}{{$t('orderDetail.yuan')}}</view>
				</view>
				<view class="pop-order-op-v">
					<!-- <view class="pop-cart">{{$t('orderDetail.addCart')}}</view> -->
					<view class="pop-buy2" v-if="type == 3" @click="createOrderClick">{{$t('orderDetail.buyNow2')}}</view>
					<view class="pop-buy2" @click="createOrderClick">{{$t('orderDetail.buyNow')}}</view>
				</view>
			</view>
		</uni-popup>

	</view>
</template>

<script>
	import request from '@/common/request.js';
	import {
		accMul,
		accAdd
	} from "@/common/util";

	export default {
		data() {
			return {
				goodsID: "",
				type: '', //1商城 2礼包 3收藏区礼包
				goodsData: {},
				skuList: [], //[{k:颜色, v: [白, 黑], value: ""}, ...]
				tempSelctedGoodsSkuSpec: {},
				vModelValue: 1,
				tempGoods: [],
				orderPrice: 0,
				orderVipPrice: 0,
				basicInfo: [],
				userInfo: getApp().globalData.userInfo,
				dicount: 0,
				feeC: {},//运费配置
				swipernumber: "",
				totalImages: 0,
				canCreatOrder: false,
				goodsNumDisable: false,
			}
		},

		computed: {
			//未算所有优惠的商品总额减去购物金总额
			dicountResultMoney() {
				let a = this.goodsData.price - this.goodsData.canDeductionAmount;
				return a.toFixed(0)
			},
			//未算所有优惠的VIP商品总额减去购物金总额
			dicountVipResultMoney() {
				let a = this.goodsData.vipPrice - this.goodsData.canDeductionAmount;
				return a.toFixed(0)
			},


			getFutureDate() {
				let weekdays = [
				        this.$t('goodsDetail.text8'),
				        this.$t('goodsDetail.text9'),
						this.$t('goodsDetail.text10'),
						this.$t('goodsDetail.text11'),
						this.$t('goodsDetail.text12'),
						this.$t('goodsDetail.text13'),
						this.$t('goodsDetail.text14'),
						
				    ];
				let futureDate = new Date()
				if (futureDate.getHours() >= 14) {
					futureDate.setTime(futureDate.getTime() + 4 * 24 * 60 * 60 * 1000);
				}else {
					futureDate.setTime(futureDate.getTime() + 3 * 24 * 60 * 60 * 1000);
				}
				const year = futureDate.getFullYear();
				const month = String(futureDate.getMonth() + 1).padStart(2, '0');
				const day = String(futureDate.getDate()).padStart(2, '0');
				const yyyymmdd = year + "-"+ month +"-" + day;
				let week = weekdays[futureDate.getDay()];
				let s = yyyymmdd + " " + week;
				console.log(s, this.$t('goodsDetail.text4'));
				return s;
			}
		},

		onLoad(options) {
			this.goodsID = options.goodsId;
			this.type = options.type;
			if (this.goodsID && this.type) {
				this.fetchGoodsDetailInfo();
				this.fetchFeeConfig();
			}
			if (this.type == 3) {
				this.fetchCanCreateOrder()
			}
			
		},

		onShow() {
			uni.removeStorage({
				key: "goods"
			})
		},
		methods: {
			fetchCanCreateOrder() {
				request.canCreateOrder({}, "", res => {
					this.canCreatOrder =res.data;
				})
			},
			
			fetchGoodsDetailInfo() {
				if (this.type == 1) {
					request.goodsDetail({}, "?goodsId=" + this.goodsID, res => {
						let data = res.data;
						let array = data.goodsBannerUrl.split(',');
						data.photoImgOssUrlList = array;
						
						this.totalImages = array.length;
						this.swipernumber = "1 / " + this.totalImages;  
						
						data.goodsContent = this.formatRichText(res.data.goodsDetails);
						if (!data.vipPrice) {
							data.vipPrice = data.price;
						}

						if (data.isSpce == "Y") {
							//多规格
							data.skuInfoJson.forEach(ele => {
								let vArray = ele.v;
								let newArray = [];
								vArray.forEach((item, index) => {
									let d = {
										value: item,
										text: item
									}
									newArray.push(d)
								})
								ele.v = newArray;
								ele.value = "";
							})

							this.skuList = data.skuInfoJson;

							data.skuList.forEach(ele => {
								let s = ele.spceInfo;
								let d = JSON.parse(s);
								ele.spceInfoDict = d;
							})
						} else {
							data.totalPrice = data.price;
							data.totalVipPrice = data.vipPrice;
							data.num = 1;
							this.orderPrice = data.price;
							this.orderVipPrice = data.vipPrice;
							// console.log(data)
						}
						this.goodsData = data;
						if (data.basicInfoList) {
							let basicInfo = JSON.parse(data.basicInfoList);
							this.basicInfo = basicInfo;
						}


					})
				} else if (this.type == 2 || this.type == 3) {
					request.giftGoodsDetail({}, "?packageId=" + this.goodsID, res => {
						let data = res.data;
						let array = data.packageBannerUrl.split(',');
						data.photoImgOssUrlList = array;
						
						this.totalImages = array.length;
						this.swipernumber = "1 / " + this.totalImages;  
						
						data.goodsContent = this.formatRichText(res.data.goodsDetails);
						data.goodsName = data.packageName
						if (!data.vipPrice) {
							data.vipPrice = data.price;
						}
						if (data.isSpce == "Y") {
							//多规格
							data.skuInfoJson.forEach(ele => {
								let vArray = ele.v;
								let newArray = [];
								vArray.forEach((item, index) => {
									let d = {
										value: item,
										text: item
									}
									newArray.push(d)
								})
								ele.v = newArray;
								ele.value = "";
							})

							this.skuList = data.skuInfoJson;

							data.skuList.forEach(ele => {
								let s = ele.spceInfo;
								let d = JSON.parse(s);
								ele.spceInfoDict = d;
							})
						} else {
							
							data.totalPrice = data.price;
							data.totalVipPrice = data.vipPrice;
							data.num = 1;
							this.orderPrice = data.price;
							this.orderVipPrice = data.vipPrice;
						}
						this.goodsData = data;
						let basicInfo = JSON.parse(data.basicInfoList);
						this.basicInfo = basicInfo;
					})
				}
				

			},

			change(e) {
				// console.log("e:", e);
				// console.log(this.skuList);
				let list = this.skuList;
				let count = 0;
				list.forEach(item => {
					if (item.value) {
						count += 1;
					}
				})
				if (count > 0 && count == list.length) { //选完所有规格, 添加商品
					let allSkuList = this.goodsData.skuList;
					for (let i = 0; i < allSkuList.length; i++) {
						let item2 = allSkuList[i];
						let dict = item2.spceInfoDict;
						let matchCount = count;
						let specDetail = "";
						for (let j = 0; j < count; j++) {
							let item = list[j];
							let k = item.k;
							let value = dict[k];
							// console.log("value",value)
							if (value == item.value) {
								matchCount -= 1;
								specDetail += value;
								if (matchCount != 0) {
									specDetail += ","
								}
							}
						}
						if (matchCount == 0) {
							let exist = false
							let newItem = item2;
							for (let i = 0; i < this.tempGoods.length; i++) {
								let d = this.tempGoods[i];
								if (d.id == newItem.id) {
									exist = true;
									break;
								}
							}

							if (exist) {
								return;
							}

							newItem.totalPrice = parseFloat(item2.price).toFixed(2);
							newItem.totalVipPrice = parseFloat(item2.vipPrice).toFixed(2);
							newItem.num = 1;
							newItem.skuSpecDetail = specDetail;


							this.tempGoods.push(newItem)


							//计算订单总价
							this.orderPrice = 0;
							this.orderVipPrice = 0;
							this.tempGoods.forEach(item4 => {
								this.orderPrice = accAdd(this.orderPrice, item4.totalPrice).toFixed(2);
								this.orderVipPrice = accAdd(this.orderVipPrice, item4.totalVipPrice).toFixed(2);
							})

							setTimeout(function() {
								list.forEach(item3 => {
									item3.value = "";
								})
								this.skuList = list;
							}, 500);

							break;
						}

					}
				}

			},

			goodsCountChange(e) {
				let list = this.tempGoods;
				this.orderPrice = 0;
				this.orderVipPrice = 0;

				list.forEach(item => {
					item.totalPrice = accMul(item.num, item.price).toFixed(2);
					item.totalVipPrice = accMul(item.num, item.vipPrice).toFixed(2);
					this.orderPrice = accAdd(this.orderPrice, item.totalPrice).toFixed(2);
					this.orderVipPrice = accAdd(this.orderVipPrice, item.totalVipPrice).toFixed(2);
				})
				this.tempGoods = list;

				this.$forceUpdate();
			},

			singleGoodsCountChange(e) {

				this.goodsData.totalPrice = accMul(this.goodsData.num, parseFloat(this.goodsData.price)).toFixed(2);
				this.goodsData.totalVipPrice = accMul(this.goodsData.num, parseFloat(this.goodsData.vipPrice)).toFixed(2);
				this.orderPrice = this.goodsData.totalPrice
				this.orderVipPrice = this.goodsData.totalVipPrice;
			},

			deleteGoods(id) {
				let data = this.tempGoods;
				this.tempGoods = data.filter(item => item.id != id);
			},

			toHome() {
				uni.switchTab({
					url: '/pages/tabbars/home'
				});
			},

			toCart() {
				uni.switchTab({
					url: '/pages/tabbars/cart'
				});
			},

			createOrderClick() {
				if (this.type == 3 && !this.canCreatOrder) {
					return;
				}
				
				let goods = [];
				if (this.type == 1) {
					if (this.goodsData.isSpce == "Y") {
						let tempGoods = this.tempGoods;
						tempGoods.forEach(item => {
							let g = {
								goodsImageUrl: this.goodsData.goodsImageUrl,
								goodsName: this.goodsData.goodsName,
								id: this.goodsData.id,
								isSpce: this.goodsData.isSpce,
								skuId: item.id,
								skuSpecDetail: item.skuSpecDetail,
								price: item.price,
								vipPrice: item.vipPrice,
								useStock: item.useStock,
								num: item.num,
								totalPrice: item.totalPrice,
								totalVipPrice: item.totalVipPrice,
								canDeductionAmount: item.canDeductionAmount,

							}
							goods.push(g);
						})

					} else {
						let g = {
							goodsImageUrl: this.goodsData.goodsImageUrl,
							goodsName: this.goodsData.goodsName,
							id: this.goodsData.id,
							isSpce: this.goodsData.isSpce,
							price: this.goodsData.price,
							vipPrice: this.goodsData.vipPrice,
							useStock: this.goodsData.useStock,
							num: this.goodsData.num,
							totalPrice: this.goodsData.totalPrice,
							totalVipPrice: this.goodsData.totalVipPrice,
							canDeductionAmount: this.goodsData.canDeductionAmount,

						}
						goods.push(g)
					}
				} else if (this.type == 2 || this.type == 3) {
					let g = {
						goodsImageUrl: this.goodsData.packageImageUrl,
						goodsName: this.goodsData.packageName,
						id: this.goodsData.id,
						isSpce: this.goodsData.isSpce,
						price: this.goodsData.price,
						vipPrice: this.goodsData.vipPrice,
						useStock: this.goodsData.useStock,
						num: this.goodsData.num,
						totalPrice: this.goodsData.totalPrice,
						totalVipPrice: this.goodsData.totalVipPrice,
						canDeductionAmount: this.goodsData.canDeductionAmount,

					}
					goods.push(g)
				}
				if (goods.length < 1) {
					return;
				}

				try {
					uni.setStorageSync('goods', goods)
					if (this.type == 3) {
						uni.navigateTo({
							url: 'createOrder?type=2'
						})
					}else {
						uni.navigateTo({
							url: 'createOrder?type=' + this.type
						})
					}
				
					

					// uni.navigateTo({
					// 	url: "orderWeb"
					// })


				} catch (e) {

				}


			},
			createorder() {
				if(this.type == 3 && !this.canCreatOrder) {
					uni.showToast({
						title:"You do not meet the requirements and are not able to purchase.",
						icon:"none"
					})
					return;
				}
				
				if (this.goodsData.isSpce == "Y") {
					this.$refs.popup.open()
				} else {
					this.$refs.popupNoSku.open()
				}
			},

			addToCardClick() {

				if (this.goodsData.isSpce == "Y") {
					this.$refs.popup.open()
				} else {
					let p = [];
					p.push({
						goodsId: this.goodsData.id,
						num: 1,
					})
					request.addToCart(p, "", res => {
						uni.showToast({
							'title': this.$t('orderDetail.addCartSuccessTip'),
							icon: 'success',
						})
					})
				}
			},

			mutilAddToCart() {
				let data = this.tempGoods;
				if (data.length > 0) {
					let p = []
					data.forEach(item => {
						p.push({
							goodsId: item.goodsId,
							skuId: item.id,
							num: item.num,
						})
					})

					request.addToCart(p, "", res => {
						uni.showToast({
							'title': this.$t('orderDetail.addCartSuccessTip'),
							icon: 'success',
						})
						this.$refs.popup.close()
					})
				}
			},

			previewImages(images) {
				uni.previewImage({
					urls: images,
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

			toAgreementClick() {
				uni.navigateTo({
					url: '/pages/loginRegist/agreement?agkey=send_return'
				})
			},
			
			fetchFeeConfig() {
				request.feeConfig({}, "", res => {
					this.feeC = res.data
					this.feeC.specialShippingFee.unshift({shippingFee: res.data.defaultShippingFee, locations: [""]})
				})
			},

			formatRichText(html) {
				if (!html) {
					return ""
				}
				// 去掉img标签里的style、width、height属性
				let newContent = html.replace(/<img[^>]*>/gi, function(match, capture) {
					match = match.replace(/style="[^"]+"/gi, '').replace(/style='[^']+'/gi, '');
					match = match.replace(/width="[^"]+"/gi, '').replace(/width='[^']+'/gi, '');
					match = match.replace(/height="[^"]+"/gi, '').replace(/height='[^']+'/gi, '');
					return match;
				});
				// 修改所有style里的width属性为max-width:100%
				newContent = newContent.replace(/style="[^"]+"/gi, function(match, capture) {
					match = match.replace(/width:[^;]+;/gi, 'max-width:100%;').replace(/width:[^;]+;/gi,
						'max-width:100%;');
					return match;
				});
				// 去掉<br/>标签
				newContent = newContent.replace(/<br[^>]*\/>/gi, '');
				// img标签添加style属性：max-width:100%;height:auto
				newContent = newContent.replace(/\<img/gi,
					'<img style="max-width:100%;height:auto;display:block;margin:0px auto;"');
				return newContent;
			},
			swiperchange(e) {
				let i = parseInt(e.detail.current) + 1
		
				this.swipernumber = i +" / " + this.totalImages;  
				console.log(e.detail.current)
			},
		}
	}
</script>

<style lang="scss" scoped>
	// ::v-deep .uni-numbox__value {

	//     border-width: 0px;

	// }

	.body {
		background-color: #F1F1F1;
	}

	.table-v {
		background-color: white;
		padding: 15px;
	}

	.basic-v {
		color: #222222;
		font-size: 16px;
		padding-bottom: 15px;

	}

	.swiper {
		height: 650rpx;
	}

	.swiper-item image {
		width: 100%;
		height: 650rpx;
	}

	.hky-box {
		width: 90%;
		margin-left: 5%;
		box-sizing: border-box;
		display: flex;
		background-color: #FFFFFF;
		line-height: 25px;
		margin-top: 10px;
		margin-bottom: 10px;
	}

	.p-n-box {
		width: 100%;
	}

	.goods-name {
		margin-top: 10px;
		color: #3D3D3D;
		font-size: 15px;
		font-weight: 500;
		margin-left: 10px;
		margin-right: 10px;
	}

	.goods-name2 {
		color: #8BC56C;
		font-size: 12px;
		font-weight: 500;
		margin-left: 10px;
		margin-top: 2px;
		margin-right: 10px;
	}

	.goods-price {
		font-weight: 700;
		font-size: 20px;
		color: #8BC56C;
		margin-top: 2px;
		margin-left: 10px;
	}

	.gap-v {
		height: 10px;
		background-color: #eeeeee;
	}

	.xiangiqng {

		margin-left: 10px;
		margin-right: 10px;
		margin-top: 10px;
	}


	.op-v {
		background-color: white;
		position: fixed;
		left: 0;
		bottom: 0;
		width: calc(100vw - 20px);
		height: 50px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding-right: 10px;
		padding-left: 10px;
	}

	.op-left-v {
		display: flex;
		align-items: center;
	}

	.op-image {
		width: 20px;
		height: 20px;
		margin-left: 10px;
	}

	.price-vv {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 10px;
	}

	.sale-c {
		color: #666666;
		font-size: 11px;
		margin-right: 10px;
	}

	.op-image2 {
		width: 20px;
		height: 20px;
		margin-left: 34px;
	}

	.price {
		text-decoration: line-through;
		margin-left: 12px;
		color: #A3A3A3;
		font-size: 11px;
		font-weight: 400;
	}

	.op-right-v {
		flex-direction: row-reverse;
		display: flex;
		align-items: center;
	}

	.buy-btn {
		margin-left: 5px;
		width: 110px;
		height: 34px;
		border-radius: 4px;
		background-color: #8BC56C;
		color: white;
		font-size: 14px;
		line-height: 34px;
		text-align: center;

	}


	.add-cart-btn {
		margin-left: 5px;
		width: 110px;
		height: 34px;
		border-radius: 4px;
		border: 1px solid #8BC56C;
		background-color: white;
		color: #8BC56C;
		font-size: 14px;
		line-height: 34px;
		text-align: center;

	}

	.godr {
		width: 100%;
		float: right;
		height: 100rpx;
		line-height: 100rpx;
		justify-content: space-around;
	}

	.sp {
		width: 60rpx;
		margin-top: 15rpx;
	}

	.but1 {
		width: 100%;
		background-color: #b29462;
		color: #FFFFFF;
		text-align: center;
	}


	uni-badge {
		position: absolute;
		margin-left: -35rpx;
	}

	.box {
		width: 100%;
		box-sizing: border-box;
		padding: 10rpx 2%;
		border-bottom: 1px solid #e6e6e6;
	}

	.box-img {
		float: left;
		margin-right: 10rpx;
		height: 30px;
	}

	.box-name {
		float: left;
	}

	.box-rate {
		float: right;
	}

	.hky-p {
		text-overflow: ellipsis;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}


	.pop-view {
		background-color: white;
		padding: 20px;
		border-radius: 10px 10px 0 0;

	}

	.pop-price-view {
		border-top: solid 1px #F9F9F9;
		border-bottom: solid 1px #F9F9F9;
		display: flex;
		width: 100%;
		align-items: center;
		height: 52px;
		justify-content: space-between;
	}

	.pop-order-op-v {
		display: flex;
		align-items: center;
		height: 50px;
		margin-top: 10px;
		justify-content: space-between;
	}

	.pop-cart {
		width: calc((100vw - 60px)/ 2.0);
		height: 38px;
		border-radius: 2px;
		color: #8BC56C;
		background-color: white;
		border: 1px solid #8BC56C;
		font-size: 14px;
		text-align: center;
		line-height: 38px;
	}

	.pop-buy {
		width: calc((100vw - 60px)/ 2.0);
		height: 38px;
		border-radius: 2px;
		background-color: #8BC56C;
		color: white;
		font-size: 14px;
		text-align: center;
		line-height: 38px;
	}

	.pop-buy2 {
		width: calc((100vw - 40px));
		height: 38px;
		border-radius: 2px;
		background-color: #8BC56C;
		color: white;
		font-size: 14px;
		text-align: center;
		line-height: 38px;
	}

	.scroll-Y {
		margin-top: 20px;
		margin-bottom: 20px;
		max-height: 40vh;
	}

	.pop-goods-v {

		border-radius: 4px;
		background-color: #F6F7F9;
		padding: 10px;
	}

	.pop-goods-one-v {
		display: flex;
		align-items: center;
		justify-content: space-between;

	}

	.pop-goods-two-v {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-top: 26px;
	}

	.pop-gap {
		height: 10px;
		background-color: white;
	}

	.pop-goods-name {
		font-size: 14px;
		color: #333333;
	}

	.pop-goods-item-price {
		font-size: 15px;
		color: #333333;
	}

	.pop-price {
		color: #3D3D3D;
		font-size: 15px;
	}

	.pop-price2 {
		font-size: #3D3D3D;
		font-size: 17px;
		font-weight: bold;
	}

	.pop-select ::v-deep .uni-select {
		margin-bottom: 10px;
		border: 1px solid #8BC56C !important;
		border-bottom: 1px solid #8BC56C !important;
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
		padding-right: 10px;
		// width: 100px;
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
		border-radius: 10px;
		background-color: #8BC56C;
	}

	.privicy-view {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 10px;
		border-bottom: 1px solid #EFEFEF;

	}

	.privicy-text {
		font-size: 14px;
		font-weight: bold;
	}

	.arrow-image {
		width: 16px;
		height: 16px;
	}

	.fee-view {
		background-color: white;
		display: flex;
		padding: 10px;
	}

	.fee-title {
		width: 70px;
		flex-shrink: 0;
		text-align: center;
		color: #A3A3A3;
		font-size: 14px;
	}

	.fee-detail-view {
		flex-grow: 1;
		margin-left: 4px;
	}

	.fee-text-view {
		display: flex;
		align-items: center;
	}

	.fee-text {
		color: #3D3D3D;
		font-size: 14px;
		flex-shrink: 0;
		width: 80px;
	}
	
	.fee-text2 {
		color: #A3A3A3;
		font-size: 12px;
		margin-left: 6px;
		
	}

	.delivery-view {
		margin-top: 4px;
		height: 36px;
		display: flex;
		align-items: center;
		background-color: #8BC56C10;
		border-radius: 2px;
	}

	.car-image {
		margin-left: 10px;
		margin-top: -3px;
		width: 24px;
		height: 24px;
		flex-shrink: 0;
		margin-right: 10px;
	}

	.delivery-text {
		color: #8BC56C;
		font-size: 12px;
	}

	.shuline {
		width: 1px;
		background-color: #A3A3A3;
		height: 15px;
		margin-left: 5px;
		margin-right: 5px;
	}
	
	.fee-item-view {
		display: flex;
		align-items: center;
		margin-bottom: 6px;
	}
	.fee-address-view {
		flex-wrap: wrap;
		display: flex;
		align-items: center;
	}
	.pv-text {
		margin-left: 10px;
		color: rgb(82, 179, 229);
		font-size: 15px;
		font-weight: bold;
		margin-bottom: 10px;
	}
	.swiper-number-v {
		position: absolute;
		right: 20px;
		top: 580rpx;
		color: black;
		padding-left: 10px;
		padding-right: 10px;
		height: 24px;
		line-height: 24px;
		border-radius: 12px;
		background-color: #ffffffaa;
	}
</style>