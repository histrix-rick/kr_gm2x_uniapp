<template>
	<view class="body">
		<view class="seticon" @click="lanClick('ko')">
			<view class="text">한국어</view>
			<image :src=" lan == 'ko' ? '../../static/green_gou.png' : ''" class="gou"></image>
		</view>
		<view class="line"></view>
		<view class="seticon" @click="lanClick('zh-Hans')">
			<view class="text">中文</view>
			<image  :src=" lan == 'zh-Hans' ? '../../static/green_gou.png' : ''" class="gou"></image>
		</view>
		<!-- <view class="line"></view>
		<view class="seticon" @click="lanClick('en')">
			<view class="text">English</view>
			<image  :src=" lan == 'en' ? '../../static/green_gou.png' : ''" class="gou"></image>
		</view> -->
	
		<view class="next-btn" @click="nextClick">{{$t('mineinfo.lanComfrim')}}</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				lan: "",
			}
		},
		
		onLoad() {
			this.lan =  getApp().globalData.language
		},
		
		methods: {
			lanClick(l) {
				this.lan = l;
			},
			nextClick() {
				if (!this.lan){
					return;
				}
				let lan = this.lan
				getApp().globalData.language = lan
				 uni.setStorage({
				 	key:"language",
					data: lan,
				 })
				//#ifdef  H5
				this.$router.go(0); //刷新页面，不然validate.js不好国际化
				//#endif
				//#ifdef  APP-PLUS
				uni.navigateTo({
					url: '/pages/mineInfo/language' // 要刷新的页面路径
				});
				//#endif
			
				this.$i18n.locale = lan
				console.log(lan)
				uni.setLocale(lan) //切换语言环境必须在this.$i18n.locale之后，否则app端会有意想不到的bug
				
			},
		}
	}
</script>

<style scoped>
	.body {
		background-color: #F8F8F8;
		min-height: calc(100vh - var(--window-top));
	}
	.seticon {
		display: flex;
		align-items: center;
		padding-left: 15px;
		padding-right: 15px;
		height: 52px;
		background-color: white;
		justify-content: space-between;
	}
	.text {
		color: #333333;
		font-size: 14px;
	}
	.gou {
		width: 16px;
		height: 16px;
	}
	.line {
		height: 1px;
		background-color: #EFEFEF;
	}
	
.next-btn {
		position: fixed;
		bottom: 46px;
		left: 10px;
		width: calc(100vw - 20px);
		height: 45px;
		text-align: center;
		color: white;
		font-size: 18px;
		line-height: 45px;
		background-color: #8BC56C;
		border-radius: 2px;
	}
</style>
