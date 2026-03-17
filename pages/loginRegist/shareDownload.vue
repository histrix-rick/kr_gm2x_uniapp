<template>
	<view class="body">
		<image src="../../static/logo192.png" class="logo"></image>
	<!-- 	<view class="app-text">Treat Tea</view> -->
		<view class="btn-one" @click="downloadClick">{{$t('share.goDownloads2')}}Treat Tea App</view>
		<!-- <a class="btn-two" href="https://oia.gm2x.com/#/" v-if="sys == 'ios'">直接在App内打开</a>
		<a class="btn-two" href="gm2xtreattea://" v-if="sys == 'android'">直接在App内打开</a> -->
		<a class="btn-two" href="gm2xtreattea://">{{$t('share.openApp')}}</a>
		<!-- <a class="btn-two" href="hbuilder://aaaa">直接在App内打开</a> -->
		
		<view class="pop-view" v-show="openPopup">
			<view class="weixin-content">
				<image src="../../static/weixin-arrow.png" class="weixin-image"></image>
				<view class="weixin-text1">{{$t('shareDownload.clickUp')}}</view>
				<view class="weixin-text2">{{$t('shareDownload.openWeb')}}</view>
			</view>
		</view>
		
	</view>
	

</template>

<script>
	import request from '@/common/request.js';
	export default {
		data() {
			return {
				sys:"",
				androidUrl:"",
				openPopup: false,
			}
		},
		
		onLoad() {
			this.sys = uni.getSystemInfoSync().platform;
			this.fetchAppVersionInfo();
			let ua = navigator.userAgent.toLowerCase();
			if (ua.match(/MicroMessenger/i) == 'micromessenger') {
			    console.log("这是在微信浏览器中");
				this.openPopup = true;
				
			} else {
			    console.log("这是在普通浏览器中");
			}

		},
		methods: {
			downloadClick() {				
				// #ifdef WEB
				const __this = this;
				let appstoreUrl = ""
				switch (uni.getSystemInfoSync().platform) {
					case 'android':
						console.log('运行Android上');
						// appstoreUrl = __this.androidUrl;
						appstoreUrl = "https://play.google.com/store/apps/details?id=com.gm2xkorea.www";
						break;
					case 'ios':
						console.log('运行iOS上');
						appstoreUrl = "https://itunes.apple.com/app/id6738643894";
						// appstoreUrl = "https://play.google.com/store/apps/details?id=com.gm2xkorea.www";
						break;
					default:
						console.log('运行在开发者工具上');
						break;
				}
				if (appstoreUrl) {
					window.open(appstoreUrl)
				}
				
				// #endif
			},
			
			openClick() {
				// #ifdef H5
				
				window.open("https://oia.gm2x.com/#/")
				// #endif
				
				// #ifdef APP-PLUS
				// plus.runtime.openURL(
				// 	"https://oia.gm2x.com/#/") 
				// #endif
			},
			
			fetchAppVersionInfo() {
				
				request.appVersion({}, "?appType=Android", res => {
					let data = res.data;
					this.androidUrl = data.appUrl
				})
			},
			
			close() {
				this.openPopup = false;
			},
		}
	}
</script>

<style scoped>
.body {
	display: flex;
	align-items: center;
	justify-content: center;
	flex-direction: column;
}

.logo {
	width: 90px;
	height: 90px;
	margin-top: 60px;
}

.app-text {
	color: #3D3D3D;
	font-size: 16px;
	font-weight: 500;
	margin-top: 16px;
}

.btn-one {
	margin-top: 120px;
	background-color: #8BC56C;
	color: white;
	width: calc(100vw - 70px);
	height: 45px;
	border-radius: 2px;
	text-align: center;
	line-height: 45px;
	font-size: 16px;
}

.btn-two {
	margin-top: 10px;
	background-color: #8BC56C20;
	color: #8BC56C;
	width: calc(100vw - 70px);
	height: 45px;
	border-radius: 2px;
	text-align: center;
	line-height: 45px;
	font-size: 16px;
	text-decoration: none;
}

.pop-view {
	position: fixed;
	top: 0;
	left: 0;
	
	width: 100vw;
	height: 100vh;
	background: #000000bb;
	display: flex;
	flex-direction: row-reverse;
	
}

.weixin-content {
	margin-top: 60px;
	margin-right: 20px;
	display: flex;
	flex-direction: column;
	align-items: end;
}

.weixin-image {
	width: 49px;
	height: 58px;
}

.weixin-text1 {
	margin-top: 20px;
	color: white;
	font-size: 20px;
	font-weight: bold;
}

.weixin-text2 {
	margin-top: 20px;
	color: white;
	font-size: 20px;
	font-weight: bold;
}

</style>
