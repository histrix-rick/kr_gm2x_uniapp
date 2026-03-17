<template>
	<view class="body">
		<view class="safe-in" :style="{height: safeHeight}"></view>
		<view class="safe-in-p" :style="{height: safeHeight}"></view>
		<view class="nav-view-p"></view>
		<view class="goods-cate-view-p"></view>
		<view class="nav-view" :style="{top: safeHeight}">
			<!-- <view class="app-name-view">
				<view class="app-name2">Treat Tea</view>
				<view class="app-name1">{{$t('app.name')}}</view>
			</view> -->
			<view style="margin-right: 10px;  margin-left: 10px;">
				<image src="../../static/logo1024low.png" style="width: 40px; height: 40px;"></image>
			</view>
			
			<view class="search-view">
				<u-search :placeholder="$t('home.searchPlacholder')" v-model="searchValue" :showAction="false"
					@search="search"></u-search>
			</view>
			<image src="../../static/home_language.png" class="lan-image" @click="showLanguaeClick"></image>
		</view>
		<view class="goods-cate-view" :style="{top: navHeight}">
			<block v-if="currentLan == 'ko'">
				<block  v-for="(item, index) in shopCateData" :key="index" >
					<view class="cate-text"  @click="shopNaviClick(item)"
						v-if="item.isEnable == 'Y'">
						{{item.koreanTitle}}
					</view>
					<view class="line55" v-if="index != shopCateData.length - 1"></view>
				</block>
				
			</block>
			<block v-else-if="currentLan == 'zh-Hans'" >
				<block v-for="(item, index) in shopCateData" :key="index">
					<view class="cate-text"  @click="shopNaviClick(item)"
						v-if="item.isEnable == 'Y'">
						{{item.chineseTitle}}
					</view>
					<view class="line55" v-if="index != shopCateData.length - 1"></view>
				</block>
				
			</block>
			<view class="langaue-pop-view" v-show="showLangaue">
				<view class="languae-item-view" @click="chooseLanguae('ko')">한국어</view>
				<view class="languae-item-view" @click="chooseLanguae('zh-Hans')">中文</view>
			</view>
		</view>
		<swiper class="banner-image" indicator-dots :autoplay="true">
			<swiper-item v-for="(image, index) in bannerInfo" :key="index" @click="openBannerUrl(image.toUrl)">
				<image :src="image.bannerImageUrl" mode="aspectFill" class="banner-image"></image>
			</swiper-item>
		</swiper>
		<!-- 新闻 -->
		<view class="news-view">
			<view class="news-left-view">
				<view class="app-name-view">
					<view class="app-name3">Treat Tea</view>
					<view class="app-name4">NEWS</view>
				</view>
				<view class="line"></view>

				<view class="news-content">
					<u-notice-bar :text="text1" direction="column" icon="" bgColor="#fff" color="#000000" fontSize="16"
						duration="5000" @click="newsClick"></u-notice-bar>
				</view>
			</view>
			<view class="arrow-view">
				<!-- <view class="red-point"></view> -->
				<image src="../../static/arrow-right.png" class="arrow-image"></image>
			</view>

		</view>
		<!-- 商店 -->

		<block v-if="currentLan == 'ko'">
			<block v-for="(item, index) in shopCateData" :key="index">
				<view class="gab"></view>
				<view class="shop-view" v-if="item.isEnable == 'Y'" @click="shopNaviClick(item)">
					<view class="shop-name-view">{{item.koreanTitle}}</view>
					<image class="shop-header-image" mode="aspectFill" :src="item.navigationImageUrl"></image>
				</view>
			</block>

		</block>

		<block v-else-if="currentLan == 'zh-Hans'">
			<block v-for="(item, index) in shopCateData" :key="index">
				<view class="gab"></view>
				<view class="shop-view" v-if="item.isEnable == 'Y'" @click="shopNaviClick(item)">
					<view class="shop-name-view">{{item.chineseTitle}}</view>
					<image class="shop-header-image" mode="aspectFill" :src="item.navigationImageUrl"></image>
				</view>
			</block>
		</block>

		<!-- 	退换货 -->
		<view class="gab"></view>
		<view class="privicy-view" @click="toAgreementClick">
			<view class="privicy-text">{{$t('goodsDetail.text1')}}</view>
			<image src="../../static/arrow-right.png" class="arrow-image2"></image>
		</view>

		<view class="gab"></view>
		<u-collapse style="background-color: white;">
			<u-collapse-item>
				<text slot="title" class="privicy-text">{{$t('home.companyAddress')}}</text>
				<text>{{companyInfo.addressText}}</text>
			</u-collapse-item>
		</u-collapse>


		<view class="company-header">{{companyInfo.copyright}}</view>
		<!-- 
		<block v-if="shopData.length > 0">
			<view class="gab"></view>
			<view class="shop-seticon-header" @click="toGoodsList(1)">
				<view class="shop-setion-header-left">
					<image src="../../static/mall_shop_header_icon.png" class="shop-image" mode="aspectFill"></image>
					<view class="shop-setion-header-title">{{$t('home.shopRecom')}}</view>
				</view>
				<view class="shop-header-right-image">
					<view class="shop-setion-header-title2">{{$t('home.more')}}</view>
					<image style="width: 6.5px; height: 11.5px; margin-right: 10px; margin-left: 5px;"
						src="../../static/gold_arrow_right.png"></image>
				</view>

			</view>
			<view class="goods-setcion">
				<view v-for="(item, index) in shopData" :key="index" class="goods-view"
					@click="toGoodsDetail(item.id, 1)">
					<block v-if="item.id">
						<image class="goods-image" mode="aspectFill" :src="item.goodsImageUrl"></image>
						<view class="goods-name">{{item.goodsName}}</view>
						<view class="goods-int">{{item.indexDes}}</view>
						<view class="goods-price-v">
							<text class="goods-price"><text class="goods-price2">{{ formatCurrency(item.price)}}<text
										class="yuan">{{$t('mine.yuan')}}</text><text
										class="goods-sell">{{$t('home.saleCount')}}{{item.saleCount}}</text></text></text>
						</view>
					</block>

				</view>
			</view>
		</block>

		<block v-if="giftData.length > 0">
			<view class="shop-seticon-header2" @click="toGoodsList(2)">
				<view class="shop-setion-header-left">
					<image src="../../static/mall_shop_header_icon2.png" class="shop-image"></image>
					<view class="shop-setion-header-title">{{$t('home.goodsListTitle')}}</view>
				</view>
				<view class="shop-header-right-image">
					<view class="shop-setion-header-title2">{{$t('home.more')}}</view>
					<image style="width: 6.5px; height: 11.5px; margin-right: 10px; margin-left: 5px;"
						src="../../static/gold_arrow_right.png"></image>
				</view>
			</view>
			<view class="goods-setcion">
				<view v-for="(item, index) in giftData" :key="index" class="goods-view"
					@click="toGoodsDetail(item.id, 2)">
					<block v-if="item.id">
						<image class="goods-image" mode="aspectFill" :src="item.packageImageUrl"></image>
						<view class="goods-name">{{item.packageName}}</view>
						<view class="goods-int">{{item.indexDes}}</view>
						<view class="goods-price-v">
							<text class="goods-price"><text class="goods-price2">{{formatCurrency(item.price)}}<text
										class="yuan">{{$t('mine.yuan')}}</text><text
										class="goods-sell">{{$t('home.saleCount')}}{{item.saleCount}}</text></text></text>
						</view>
					</block>

				</view>
			</view>
		</block>

		<block v-if="collectData.length > 0">
			<view class="shop-seticon-header2" @click="toGoodsList(3)">
				<view class="shop-setion-header-left">
					<image src="../../static/mall_shop_header_icon3.png" class="shop-image"></image>
					<view class="shop-setion-header-title">{{$t('home.shopCollect')}}</view>
				</view>
				<view class="shop-header-right-image">
					<view class="shop-setion-header-title2">{{$t('home.more')}}</view>
					<image style="width: 6.5px; height: 11.5px; margin-right: 10px; margin-left: 5px;"
						src="../../static/gold_arrow_right.png"></image>
				</view>
			</view>

			<view v-for="(item, index) in collectData" :key="index" class="goods-view2"
				@click="toGoodsDetail(item.id, 3)">
				<image class="goods-image2" mode="aspectFill" :src="item.packageImageUrl"></image>
				<view class="goods-name">{{item.packageName}}</view>
				<view class="goods-int">{{item.indexDes}}</view>
				<view class="goods-price-v">
					<text class="goods-price"><text class="goods-price2">{{formatCurrency(item.price)}}<text
								class="yuan">{{$t('mine.yuan')}}</text><text
								class="goods-sell">{{$t('home.saleCount')}}{{item.saleCount}}</text></text></text>
				</view>
			</view>
		</block>

		<view class="company-header">{{companyInfo.agName}}</view>
		<view class="compant-text-view">
			<rich-text :nodes="companyInfo.agDetails"></rich-text>
		</view> -->


		<u-popup :show="openPromtion" mode="center" bgColor="transparent" @close="closePromotion"
			:closeOnClickOverlay="false">
			<view class="pop-view">
				<view class="pop-close-v" @click="closePromotion">
					<image src="../../static/close_yuan.png" class="close-yuan-image"></image>
				</view>
				<view class="pop-cotent-v">
					<image class="pop-nav-image" src="../../static/gold_gm2x.png"></image>
					<view class="pop-content-text">
						{{ruleData.popupText}}
					</view>
					<view class="pop-rule-time1">{{$t('home.popTime')}}</view>
					<view class="pop-rule-time2">{{ruleData.startDate}} - {{ruleData.endDate}}</view>
					<view class="pop-btn-v" @click="toPromotion">
						<view class="pop-btn-text">{{$t('home.popJion')}}</view>
						<image src="../../static/home_arrow_go.png" class="pop-arrow"></image>
					</view>
				</view>
			</view>
		</u-popup>
		
		<!-- <u-popup :show="fromLogin" mode="center" bgColor="transparent" @close="closeLoginAlert"
			:closeOnClickOverlay="true">
			<view class="pop-view">
				<image class="login-image" src="../../static/home_login_msg.png"></image>
			</view>
		</u-popup> -->


	</view>
</template>

<script>
	import request from '@/common/request.js';
	import Updater from '@/uni_modules/guyue-updater/index';
	import ENV_CONFIG from '@/common/env.js';

	export default {
		data() {
			return {
				shopData: [],
				giftData: [],
				collectData: [],
				shopCateData: [],
				bannerInfo: [],
				navHeight: "",
				safeHeight: "",
			
				openPromtion: false,
				ruleData: {},
				companyInfo: {},
				searchValue: "",
				showLangaue: false,
				currentLan: getApp().globalData.language,
				newsInfo: {},

				text1: [],
				fromLogin: false,
			}
		},

		onLoad(option) {
			this.fetchBannerImage();
			this.fetchRules()
			this.fetchNewsInfo()
			this.fetchCompanyInfo()
			// #ifdef APP
				this.fetchAppVersionInfo()
			// #endif
			if (option.fromLogin) {
				this.fromLogin = true;
			}
			
		},
		onReady() {

			const {
				statusBarHeight,
				safeAreaInsets
			} = uni.getSystemInfoSync();
			this.safeHeight = safeAreaInsets.top + "px";
			this.navHeight = safeAreaInsets.top + 62 + "px"
			let lan = getApp().globalData.language
			console.log("height", safeAreaInsets.top, this.navHeight)
			if (!lan) {
				// this.changeLanguage();
				getApp().globalData.language = "ko"
				this.currentLan = "ko"
			}
			if (getApp().globalData.token) {
				uni.setTabBarItem({
					index: 1,
					visible: true,
				})
			} else {
				uni.setTabBarItem({
					index: 1,
					visible: false,
				})
			}
			this.fetchShopCateInfo();
		},

		methods: {

			search(e) {
				if (e) {
					uni.navigateTo({
						url: '/pages/goods/goodsSearchList?value=' + e,
					})
					this.searchValue = "";
				}
			},
			
			fetchAppVersionInfo() {
				let appVersion = ENV_CONFIG.appVersion;
				
				let type = 'Android';
				if (uni.getSystemInfoSync().platform == 'ios') {
					type = "IOS";
				}else if (appVersion == 'google'){
					type = 'Google';
				}
				// content: string; // 必填，更新内容，内容中使用 \n 进行换行
				//    downUrl: string; // 必填，wgt热更新请给出 .wgt 的文件地址，APK整包更新请设置下载apk地址，ios请设置苹果商店的连接地址;
				//    title?: string; // 用于显示弹窗标题，默认 发现新版本
				//  versionName?: string; // 版本名，用于显示更新版本，如 1.0.0
				//  quiet?: boolean; // 是否是静默更新，开启后，不会有弹窗，会在后台下载更新文件，在下次启动APP时使用更新
				//  force?: boolean; // 是否是强制更新，开启后，弹窗无法被关闭，必须更新
				//    updateBtnText?: string; // 升级按钮文字，默认 立即升级
				//    downMsgTip?: string; // 仅android，默认 下载中，请稍后
				//    downSucTip?: string; // 仅android，默认 下载完成，安装中
				//    downErrorTip?: string; // 仅android，默认 下载失败，请重试
				
				request.appVersion({}, "?appType=" + type, res => {
					let data = res.data;
					if (!data) {
						return;
					}
					let currnetCode = uni.getSystemInfoSync().appVersionCode;
					console.log(currnetCode)
					if (currnetCode < data.forceVersion) {
						//强制更新
						Updater.update({
							content: data.updateContext,
							versionName: data.appName,
							downUrl: data.appUrl,
							force: true,
						})
						
					}else if (currnetCode < data.currVersion) {
						//建议更新
						Updater.update({
							content: data.updateContext,
							versionName: data.appName,
							downUrl: data.appUrl,
							force: false,
						})
					}
				})
			},
			
			fetchCompanyInfo() {
				request.companyInfo({}, "", res => {
					this.companyInfo = res.data
				})
			},

			fetchShopCateInfo() {
				request.homeShopCateInfo({}, "", res => {
					// console.log(getApp().globalData.language);
					this.shopCateData = res.data;
				})
			},

			shopNaviClick(item) {
				console.log(item);
				let title = "";
				if (this.currentLan == 'ko') {
					title = item.koreanTitle
				} else if (this.currentLan == 'zh-Hans') {
					title = item.chineseTitle
				}
				if (item.navigationUrl == 'InvestmentMall') {
					uni.navigateTo({
						url: '/pages/goods/goodsList?type=' + 3 + "&title=" + title,
					})
				} else if (item.navigationUrl == 'member') {
					uni.navigateTo({
						url: '/pages/goods/goodsList?type=' + 2 + "&title=" + title,
					})
				} else if (item.navigationUrl == 'famousBrand') {
					uni.navigateTo({
						url: '/pages/goods/goodsList?type=' + 1 + "&title=" + title,
					})
				}
			},

			toAgreementClick() {
				uni.navigateTo({
					url: '/pages/loginRegist/agreement?agkey=send_return'
				})
			},

			fetchNewsInfo() {
				request.homeNesInfo({}, "", res => {
					if (res.data && res.data.length > 0) {
						let a = [];
						let b = [];
						res.data.forEach(ele => {
							a.push(ele.title);
							b.push(ele)
						})
						this.text1 = a;
						this.newsInfo = b;
					}

				})
			},

			newsClick(e) {
				let item = this.newsInfo[e];
				uni.navigateTo({
					url: '/pages/promotion/news',
					success: function(res) {
						res.eventChannel.emit('news', {
							item
						})
					}
				})

			},

			fetchGoodsList() {
				let p = "?pageSize=4&&pageNum=1"
				request.goodsList({}, p, res => {
					let data = res.data;
					if (data && data.length % 2 != 0) {
						data.push({})
					}
					this.shopData = res.data
				})
			},

			fetchGiftGoodsList() {
				let p = "?pageSize=4&pageNum=1&packageType=1"
				request.goodsGiftList({}, p, res => {
					let data = res.data;
					if (data && data.length % 2 != 0) {
						data.push({})
					}
					this.giftData = res.data
				})

				let p2 = "?pageSize=4&pageNum=1&packageType=2"
				request.goodsGiftList({}, p2, res => {
					this.collectData = res.data

				})
			},
			toGoodsDetail(id, type) {
				if (id) {
					uni.navigateTo({
						url: '/pages/goods/goodsDetail?goodsId=' + id + "&type=" + type,
					})
				}
			},

			toGoodsList(type) {
				uni.navigateTo({
					url: '/pages/goods/goodsList?type=' + type,
				})
			},

			fetchBannerImage() {
				request.homeBannerImages({}, "", res => {
					this.bannerInfo = res.data;
				})
			},

			openBannerUrl(d) {
				// #ifdef APP-PLUS
				plus.runtime.openURL(d) // plus.runtime.openWeb(href);
				// #endif

				// #ifdef H5
				window.open(d)
				// #endif
			},

			//千分一下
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

			closePromotion() {
				this.openPromtion = false;
			},
			
			closeLoginAlert() {
				this.fromLogin = false;
			},

			fetchRules(show) {
				request.promotionRule({}, "", res => {
					if (res.data) {
						this.ruleData = res.data
						this.openPromtion = true;
					} else {
						this.ruleData = {}
					}
				})
			},

			//跳转活动
			toPromotion() {
				this.closePromotion();
				uni.navigateTo({
					url: "/pages/promotion/promotion"
				})
			},

			//公司信息
			fetchComInfo() {
				request.agreement({}, "?agKey=company", res => {
					this.companyInfo = res.data;

				})
			},

			//修改语言
			showLanguaeClick() {
				this.showLangaue = !this.showLangaue;
			},


			chooseLanguae(lan) {
				this.showLangaue = false;
				let nowLan = getApp().globalData.language;
				if (nowLan == lan) {
					return;
				}
				
				getApp().globalData.language = lan;
				this.currentLan = lan
				uni.setStorage({
					key: "language",
					data: lan,
				})
				//#ifdef  H5
				this.$router.go(0); //刷新页面，不然validate.js不好国际化
				//#endif
				//#ifdef  APP-PLUS
				uni.navigateTo({
					url: '/pages/tabbars/home' // 要刷新的页面路径
				});
				//#endif

				this.$i18n.locale = lan
				console.log(lan)
				uni.setLocale(lan) //切换语言环境必须在this.$i18n.locale之后，否则app端会有意想不到的bug

			},
		},


	}
</script>

<style scoped>
	.body {
		background-color: #EFEFEF;
	}
	
	.safe-in-p {
		background-color: #8BC56C;
		background-color: white;
		position: fixed;
		width: 100vw;
		z-index: 10;
		left: 0;
		top: 0;
	}

	.safe-in {
		background-color: #8BC56C;
		background-color: white;
	}
	
	.nav-view-p {
		height: 62px;
	}

	.nav-view {
		/* background: linear-gradient(180deg, rgba(240, 176, 97, 0.2) 1%, rgba(237, 190, 132, 0.2) 49%, rgba(255, 212, 158, 0.2) 99%); */
		background-color: #8BC56C;
		background-color: white;
		display: flex;
		height: 62px;
		align-items: center;
		justify-content: center;
		position: fixed;
		left: 0;
		width: 100vw;
		z-index: 10;
	}

	.app-name-view {
		margin-left: 15px;
		display: flex;
		flex-direction: column;
		align-items: center;
		margin-right: 15px;
		flex-shrink: 0;
	}

	.app-name1 {
		color: white;
		font-size: 13px;
	}

	.app-name2 {
		color: white;
		font-size: 17px;
		font-weight: bold;
	}

	.search-view {
		flex-grow: 1;
	}

	.lan-image {
		width: 28px;
		height: 28px;
		margin-left: 15px;
		margin-right: 15px;
		flex-shrink: 0;
	}
	
	.goods-cate-view-p {
		height: 48px;
	}

	.goods-cate-view {
		position: fixed;
		left: 0;
		width: 100vw;
		z-index: 10;
		display: flex;
		align-items: center;
		height: 48px;
		background-color: white;
	
	}

	.langaue-pop-view {
		position: absolute;
		right: 0;
		top: 0;
		width: 144px;
		background-color: #fff;
		z-index: 2;
		box-shadow: 0px 2px 3px #CCCCCC;
	}

	.languae-item-view {
		width: 100%;
		height: 48px;
		text-align: center;
		line-height: 48px;
		color: #000000;
		font-size: 16px;
	}

	.cate-text {
		flex: 1;
		color: #333333;
		font-size: 17px;
		text-align: center;
		line-height: 48px;
		height: 48px;
	}

	.banner-image-v {
		width: 100vw;
		height: 148px;
		margin-top: -48px;
	}
	.banner-image {
		width: 100vw;
		height: 148px;
	}

	.news-view {
		margin-left: 10px;
		margin-top: 10px;
		background-color: white;
		border-radius: 8px;
		padding-top: 5px;
		padding-bottom: 5px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		width: calc(100vw - 20px);
	}

	.arrow-view {
		margin-right: 10px;
		flex-shrink: 0;
		display: flex;
		align-items: center;
	}

	.red-point {
		width: 6px;
		height: 6px;
		border-radius: 3px;
		background-color: #F70C11;
	}

	.arrow-image {
		width: 16px;
		height: 16px;
		margin-left: 5px;
	}

	.news-left-view {
		display: flex;
		align-items: center;
	}

	.app-name-view2 {
		margin-left: 10px;
		display: flex;
		flex-direction: column;
		align-items: center;
		margin-right: 8px;
		flex-shrink: 0;
	}

	.app-name3 {
		color: #8BC56C;
		font-size: 16px;
		font-weight: 700;
	}

	.app-name4 {
		color: #000000;
		font-size: 16px;
		font-weight: 700;
	}

	.line {
		width: 1px;
		height: 24px;
		background-color: #D8D8D8;
		flex-shrink: 0;
	}

	.news-content {
		margin-left: 8px;
		font-size: 16px;
		width: calc(100vw - 170px);
		/* 	color: #000000; */
		/* 	text-wrap: nowrap;
		overflow: hidden;
		text-overflow: ellipsis; */
		margin-right: 5px;
	}

	.gab {
		height: 10px;
	}

	.shop-view {
		padding: 10px;
		background-color: white;
	}

	.shop-name-view {
		margin-left: 2px;
		margin-top: 5px;
		color: black;
		font-size: 18px;
		font-weight: 500;
	}

	.shop-header-image {
		width: 100%;
		height: 140px;
		margin-top: 15px;
	}

	.shop-seticon-header {
		display: flex;
		align-items: center;
		height: 54px;
		width: 100%;
		background-color: white;
		justify-content: space-between;
	}

	.shop-seticon-header2 {
		display: flex;
		align-items: center;
		height: 54px;
		width: 100%;
		background-color: white;
		justify-content: space-between;
		margin-top: 10px;
	}

	.shop-image {
		width: 24px;
		height: 24px;
	}

	.shop-setion-header-left {
		display: flex;
		align-items: center;
		margin-left: 12px;
	}

	.shop-setion-header-title {
		color: #222222;
		font-size: 18px;
		margin-left: 11px;
	}

	.shop-setion-header-title2 {
		color: #8BC56C;
		font-size: 14px;
	}

	.goods-setcion {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-around;
		background-color: white;
	}

	.goods-view {
		width: 174px;
		height: 240px;
		background-color: white;
		margin-bottom: 10px;
	}

	.goods-image {
		width: 170px;
		height: 156px;
		border: solid 2px #D5C6A7;
	}

	.goods-view2 {

		height: 270px;
		background-color: white;
		padding-left: 10px;
		padding-right: 10px;
	}

	.goods-image2 {
		width: calc(100vw - 20px - 4px);
		height: 175px;
		border: solid 2px #D5C6A7;
	}

	.goods-name {
		margin-top: 4px;
		font-size: 15px;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		color: #3D3D3D;
		font-weight: 500;
	}

	.goods-int {
		margin-top: 5px;
		font-size: 12px;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		color: #8BC56C;
	}

	.goods-price-v {
		margin-top: 5px;
	}

	.goods-price {
		font-size: 12px;
		color: #8BC56C;

	}

	.goods-price2 {
		font-size: 20px;
		color: #8BC56C;
		font-weight: 700;
	}

	.goods-price3 {
		font-size: 12px;
		color: #8BC56C;
		font-weight: 700;
	}

	.yuan {
		font-size: 14px;
		color: #8BC56C;
		font-weight: 700;
	}

	.goods-sell {
		font-size: 11px;
		color: #A3A3A3;
		margin-left: 5px;
		font-weight: 400;
	}

	.shop-header-right-image {
		display: flex;
		align-items: center;
	}

	.pop-view {}

	.pop-close-v {
		display: flex;
		flex-direction: row-reverse;
	}

	.close-yuan-image {
		width: 24px;
		height: 24px;
	}
	
	.login-image {
		width: 256px;
		height: 320px;
	}

	.pop-cotent-v {
		margin-top: 40px;
		background-image: url('/static/home_pro_bg.png');
		background-size: cover;
		background-repeat: no-repeat;
		background-position: center;
		width: 280px;
		height: 345px;
		margin-top: 8px;
		display: flex;
		align-items: center;
		flex-direction: column;
	}

	.pop-nav-image {
		width: 99px;
		height: 18.5px;
		margin-top: 15px;
	}

	.pop-content-text {
		padding-left: 30px;
		padding-right: 30px;
		margin-top: 40px;
		height: 140px;
		font-size: 25px;
		font-weight: 900;
		color: #3D3D3D;
		text-align: center;
		text-decoration-line: underline;
		text-decoration-color: #FFDDA8;
		text-decoration-style: solid;
	}

	.pop-rule-time1 {
		font-size: 12px;
		color: #3D3D3D;
		margin-top: 33px;
	}

	.pop-rule-time2 {
		padding-left: 10px;
		padding-right: 10px;
		margin-top: 5px;
		font-size: 17px;
		color: #3D3D3D;
	}

	.pop-btn-v {
		margin-top: 12px;
		height: 32px;
		padding-left: 8px;
		padding-right: 2px;
		border-radius: 16px;
		display: flex;
		align-items: center;
		background-color: white;
	}

	.pop-btn-text {
		color: #3D3D3D;
		font-size: 14px;
	}

	.pop-arrow {
		width: 30px;
		height: 30px;
		margin-left: 5px;
	}

	.company-header {
		padding: 10px;
		font-size: 12px;
		font-weight: bold;
		text-align: center;
		color: #999999;
	}

	.compant-text-view {
		padding: 10px;

	}

	.privicy-view {
		background-color: white;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 10px 15px;
		border-bottom: 1px solid #EFEFEF;

	}

	.privicy-text {
		font-size: 14px;
		font-weight: bold;
	}

	.arrow-image2 {
		width: 16px;
		height: 16px;
	}
	
	.line55 {
		width: 1px;
		height: 30px;
		background-color: #efefef;
	}
</style>