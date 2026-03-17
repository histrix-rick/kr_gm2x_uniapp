<template>
	<view class="body">
		<view class="header-v" :style="{ height: topSectionHeight }">
			<view :style="{ height: statuesHeight }"></view>
			<view class="nav-view">{{$t('wealth.wealthTitle')}}</view>
			<view class="header-info-v">
				<image class="head-img" mode="aspectFill" :src="userInfo.headUrl ? userInfo.headUrl : '../../static/pic_p.png'"></image>
				<view class="head-right-v">
					<view class="name-v">
						<view class="name-text" v-if="userInfo.nickname">{{userInfo.nickname}}</view>
						<view class="name-text" v-else>{{userInfo.account}}</view>
						
						<view class="vip-v">
							<image class="vip-img" src="../../static/wealth_vip_label.png"></image>
							<view class="vip-text">{{mineLevel}}</view>
						</view>
						<view class="vip-v2" v-if="userInfo.collectorLevel > 0">
							<view class="vip-text2">{{collectLevel}}</view>
						</view>
					</view>
					<view class="regist-text">{{$t('wealth.registTime')}}：{{userInfo.registrationTime}}</view>
				</view>
			</view>
		</view>
		
		<!-- 返本额度 -->
		<view class="fanben-view" @click="toFanBen">
			<view class="fanben-text1"><text class="fanben-text2">{{$t('wealth.returnMax')}}<text class="fanben-text3">{{formatCurrency(returnMoneyInfo.buyReturnBonus)}}</text></text></view>
			<image src="../../static/arrow-right.png" class="arrow"></image>
		</view>
		
		<!-- 升级进度 -->
		
		<view class="upgrade-view" v-if="levelInfo.levelDes">
			<view class="grade-setion1">
				<text class="grade-setion1-text1">{{$t('wealth.upgradeProgress')}}</text><text class="grade-setion1-text2">({{mineLevel}} > {{levelInfo.levelDes}})</text>
			</view>
			<block v-for="(item,index) in levelInfo.conditionList" :key="index">
				<view class="grade-setion2">
					<view class="grade-setion2-left-v">
						<view class="grade-setion2-text11">{{item.des}}</view>
						<view class="grade-setion2-text1">{{item.brDes ? item.brDes : ""}}</view>
					</view>
					<view class="ppppp-v">
						<view class="ppppp-vv"  :style="{'margin-left': item.leftPx}">
							<view class="progress-vv">
								<view class="progress-v"><text class="progress-v-text1">{{formatCurrency(item.amount)}}</text><text class="progress-v-text2">/{{formatCurrency(item.needAmount)}}</text></view>
							</view>
							<image src="../../static/sanjiao_down.png" class="sanjiao-image"></image>
						</view>
						<view style="width: 150px;">
							<u-line-progress :percentage="item.per" activeColor="#8BC56C" inactiveColor="#D8D8D8" ></u-line-progress>
						</view>
					</view>
					
				</view>
			</block>
			
			
			<!-- <view class="grade-setion2">
				<view>
					<text class="grade-setion2-text1">距离荣誉会长仅差<text class="grade-setion2-text2">200000</text>元</text>
				</view>
				<view style="width: 150px;">
					<u-line-progress :percentage="30" activeColor="#8BC56C" inactiveColor="#ffffff50" ></u-line-progress>
				</view>
			</view> -->
		</view>
		
		<!-- 升级权益 -->
		<view class="upgrade-right-view">
			<view  class="upgrade-right-heder-view">
				<view class="upgrade-right-heder-text">{{$t('wealth.upgradeRight')}}</view>
				<image src="" class="arrow"></image>
			</view>
			
			<view class="right-content-v" v-for="(item, index) in levelInfo.authorizeArray" :key="index">
				<view class="right-item" v-for="(item2, index2) in item" :key="index2">
					<image class="right-image" mode="aspectFill" :src="item2.icon"></image>
					<view class="right-text1">{{item2.des}}</view>
				</view>
			</view>
			
			<!-- <view class="right-content-v">
				<view class="right-item" v-for="(item, index) in rightArray2" :key="index">
					<image class="right-image"></image>
					<view class="right-text1">推荐奖励</view>
				</view>
			</view> -->
		</view>
		
		<!-- 收益业绩 -->
		<view class="income-view">
			<view class="income-header-v" @click="toDetailClick(3)">
				<view class="income-header-left-v">
					<view :class=" selectedInfo == 1 ? 'income-title-selected' : 'income-title-normal'" @click.stop="selectShowType(1)">{{$t('wealth.income')}}</view>
					<view :class=" selectedInfo == 2 ? 'income-title-selected' : 'income-title-normal'" @click.stop="selectShowType(2)">{{$t('wealth.performance')}}</view>
				</view>
				<image src="../../static/arrow-right.png" class="arrow"></image>
			</view>
			
			<view v-if="selectedInfo == 1">
				<view class="icome-money-title">{{$t('wealth.todayInco')}}</view>
				<!-- <view class="icome-money-title2">{{formatCurrency(incomInfo.todayIncome)}}</view> -->
				<view class="income-money-detail-v" >
					<view class="incom-money-item" @click="toDetailClick(1)">
						<view class="incom-money-item-title-v">
							<view class="incom-money-item-text">{{$t('wealth.today222')}}</view>
							<image src="../../static/arrow-orngre.png" class="arrow-or"></image>
						</view>
						<view class="income-money-text2">{{formatCurrency(incomInfo.todayIncome)}}</view>
					</view>
					<view class="incom-money-item" @click="toDetailClick(2)">
						<view class="incom-money-item-title-v">
							<view class="incom-money-item-text">{{$t('wealth.month')}}</view>
							<image src="../../static/arrow-orngre.png" class="arrow-or"></image>
						</view>
						<view class="income-money-text2">{{formatCurrency(incomInfo.monthIncome)}}</view>
					</view>
					<view class="incom-money-item" @click="toDetailClick(3)">
						<view class="incom-money-item-title-v">
							<view class="incom-money-item-text">{{$t('wealth.total')}}</view>
							<image src="../../static/arrow-orngre.png" class="arrow-or"></image>
						</view>
						<view class="income-money-text2">{{formatCurrency(incomInfo.totalIncome)}}</view>
					</view>
				</view>
			</view>
			
			<view v-if="selectedInfo == 2">
				<view class="icome-money-title">{{$t('wealth.todayPerfor')}}</view>
			<!-- 	<view class="icome-money-title2">{{formatCurrency(perforInfo.todayPerformance)}}</view> -->
				<view class="income-money-detail-v" >
					<view class="incom-money-item" @click="toDetailClick(1)">
						<view class="incom-money-item-title-v">
							<view class="incom-money-item-text">{{$t('wealth.today222')}}</view>
							<image src="../../static/arrow-orngre.png" class="arrow-or"></image>
						</view>
						<view class="income-money-text2">{{formatCurrency(perforInfo.todayPerformance)}}</view>
					</view>
					<view class="incom-money-item" @click="toDetailClick(2)">
						<view class="incom-money-item-title-v">
							<view class="incom-money-item-text">{{$t('wealth.month')}}</view>
							<image src="../../static/arrow-orngre.png" class="arrow-or"></image>
						</view>
						<view class="income-money-text2">{{formatCurrency(perforInfo.monthPerformance)}}</view>
					</view>
					<view class="incom-money-item" @click="toDetailClick(3)">
						<view class="incom-money-item-title-v">
							<view class="incom-money-item-text">{{$t('wealth.total')}}</view>
							<image src="../../static/arrow-orngre.png" class="arrow-or"></image>
						</view>
						<view class="income-money-text2">{{formatCurrency(perforInfo.totalPerformance)}}</view>
					</view>
				</view>
			</view>
		</view>
		
		<!-- 我的粉丝 -->

		<view class="fans-view" @click="toMineFansClick">
			<view class="fanben-text1"><text class="fanben-text2">{{$t('wealth.fans')}}</text></view>
			<image src="../../static/arrow-right.png" class="arrow"></image>
		</view>
		
		<!-- 会员谱系图 -->
		<!-- <view class="fanben-view2" @click="toTreeClick">
			<view class="fanben-text1"><text class="fanben-text2">{{$t('tree.title')}}</text></view>
			<image src="../../static/arrow-right.png" class="arrow"></image>
		</view> -->
		
		<view class="botoom-v"></view>
	</view>
</template>

<script>
	import request from '@/common/request.js';
		
	export default {
		data() {
			return {
				userInfo: {},
				returnMoneyInfo: {},
				levelInfo:{},
				perforInfo: {},//业绩
				incomInfo: {},//收益
				selectedInfo: 1,
				topSectionHeight: "200px",
				statuesHeight:"0px",
				
			}
		},
		
		computed: {
			mineLevel() {
				if (this.userInfo.membershipLevel == 1) {
					return "VIP";
				}else if (this.userInfo.membershipLevel == 2) {
					return "S.VIP";
				}else if (this.userInfo.membershipLevel == 3) {
					return this.$t('wealth.lelve1');
				}else if (this.userInfo.membershipLevel == 4) {
					return this.$t('wealth.lelve2');
				}else if (this.userInfo.membershipLevel == 5) {
					return this.$t('wealth.lelve3');
				}else if (this.userInfo.membershipLevel == 6) {
					return this.$t('wealth.lelve4');
				}else if (this.userInfo.membershipLevel == 7) {
					return this.$t('wealth.lelve5');
				}else if (this.userInfo.membershipLevel == 8) {
					return this.$t('wealth.lelve6');
				}else if (this.userInfo.membershipLevel == 9) {
					return this.$t('wealth.lelve7');
				}else if (this.userInfo.membershipLevel == 10) {
					return this.$t('wealth.lelve8');
				}
				return this.$t('wealth.lelve0');
			},
			
			collectLevel() {
				if (this.userInfo.collectorLevel == 1) {
					return this.$t('wealth.collectLevel1')
				}else if (this.userInfo.collectorLevel == 2) {
					return this.$t('wealth.collectLevel2')
				}else if (this.userInfo.collectorLevel == 3) {
					return this.$t('wealth.collectLevel3')
				}
				return "";
			},
			
			
		},
		
		onLoad() {
				this.fetchMoneyReturnInfo();
				this.fetchLevelUpInfo();
				this.fetchIncomeInfo();
				this.fetchPerfInfo();
		},
		onReady() {
			const {
				statusBarHeight
			} = uni.getSystemInfoSync();
			this.topSectionHeight = statusBarHeight + 180 + "px"
			this.statuesHeight = statusBarHeight + "px"
		},
		
		onShow() {
			this.fetchUserInfo();
		},
		methods: {
			fetchUserInfo() {
				request.userInfo({}, "", res => {
					this.userInfo = res.data;
					getApp().globalData.userInfo = res.data;
					uni.setStorage({
						key: "userInfo",
						data: res.data,
					})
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
			//获取返现信息
			fetchMoneyReturnInfo() {
				request.userMoneyReturn({}, "", res => {
					this.returnMoneyInfo = res.data
				})
			},
			//升级信息
			fetchLevelUpInfo() {
				request.userLevelUpInfo({}, "", res => {
					if (res.data.conditionList) {
						res.data.conditionList.forEach(item => {
						
							item.per = (item.amount / item.needAmount * 100).toFixed(0)
							if ((item.amount / item.needAmount * 150) > 134) {
								item.leftPx = "140px"
							}else {
								item.leftPx = (item.amount / item.needAmount * 150) - 5  + "px"
							}
						})
					}
					
					let a = res.data.authorizeEnumList;
					let length = a.length;
					length += 4 -  length % 4;
					let array = []
					let list ;
					
					if (a) {
						for(let i = 0; i< length; i += 4) {
							let list1 = []
							for (let j = 0; j < 4; j ++) {
								if (i + j < a.length) {
									list1.push(a[i+j])
								}else {
									list1.push({})
								}
							}
							array.push(list1);
						}
					}
					
										
					res.data.authorizeArray = array;
					this.levelInfo = res.data
					
				})
			},
			
			//业绩信息
			fetchPerfInfo(){
				request.userPerforInfo({}, "", res => {
					this.perforInfo = res.data;
				})
			},
			//收益信息
			fetchIncomeInfo() {
				request.userIncomeInfo({}, "", res => {
					this.incomInfo = res.data
				})
			},
			
			selectShowType(t) {
				this.selectedInfo = t;
			},
			
			toMineFansClick() {
				
			},
			
			toDetailClick(type) {
				if (this.selectedInfo == 1) {
					//收益明细
					uni.navigateTo({
						url:"/pages/wealth/wealthIncomeDetail?type=" + type
					})
				}else if (this.selectedInfo == 2) {
					//业绩明细
					uni.navigateTo({
						url:"/pages/wealth/performanceDetail?type=" + type
					})
				}
			},
			
			toFanBen() {
				uni.navigateTo({
					url:"/pages/wealth/returnMoneyDetail"
				})
			},
			
			toMineFansClick() {
				uni.navigateTo({
					url:"/pages/wealth/fans"
				})
			},
			
			toTreeClick() {
				uni.navigateTo({
					url:'/pages/promotion/tree'
				})
			},
		}
	}
</script>

<style scoped>
	
	.body {
		background-color: #F7F7F7;
		min-height: calc(100vh - var(--window-top) - var(--window-bottom));
	}
	
	.header-v {
		background: linear-gradient(180deg, #E3EDDE 1%, #EDF2DD 48%, #EFF3E3 99%);
		height: 200px;
		width: 100%;
	}
	
	.nav-view {
		height: 48px;
		text-align: center;
		line-height: 64px;
		font-size: 18px;
		color: black;
		font-weight: 500;
	}
	.gap-v {
		height: 85px;
	}
		
	.header-info-v {
		margin-top: 20px;
		margin-left: 10px;
		width: calc(100vw - 20px);
		border-radius: 8px;
		height: 76px;
		border: 1px #8BC56C solid;
		display: flex;
		align-items: center;
		background-color:rgba(255, 255, 255, 0.5)
	}
	
	.head-img {
		margin-left: 15px;
		width: 52px;
		height: 52px;
		border-radius: 26px;
		background-color: white;
	}
	
	.head-right-v {
		margin-left: 12px;
	}
	
	.name-v {
		display: flex;
		align-items: center;
	}
	.name-text {
		color: #000000;
		font-size: 16px;
		font-weight: 500;
	}
	.vip-v {
		height: 18px;
		margin-left: 6px;
		border-radius: 9px;
		background: linear-gradient(180deg, #8BC56C 1%, #CFE462 48%, #D3E189 99%);
		display: flex;
		align-items: center;
		padding-left: 8px;
		padding-right: 8px;
	}
	.vip-v2 {
		height: 18px;
		margin-left: 6px;
		border-radius: 9px;
		background: linear-gradient(180deg, #FA490C 1%, #FFD0A3 99%);
		display: flex;
		align-items: center;
		padding-left: 8px;
		padding-right: 8px;
	}
	.vip-img {
		width: 12.5px;
		height: 9.5px;
	}
	.vip-text {
		margin-left: 3px;
		font-weight: 500;
		color: white;
		font-size: 11px;
	}
	.vip-text2 {
		font-weight: 500;
		color: white;
		font-size: 11px;
	}
	.regist-text {
		color: #666666;
		font-size: 12px;
		margin-top: 11px;
	}
	.fanben-view {
		margin-top: -26px;
		height: 52px;
		margin-left: 10px;
		width: calc(100vw - 20px);
		border-radius: 8px;
		background-color: white;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}
	
	.fanben-view2 {
		margin-top: 10px;
		height: 52px;
		margin-left: 10px;
		width: calc(100vw - 20px);
		border-radius: 8px;
		background-color: white;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}
	.arrow {
		width: 16px;
		height: 16px;
		margin-right: 16px;
	}
	
	.fanben-text1 {
		margin-left: 16px;
	}
	
	.fanben-text2 {
		color: #333333;
		font-size: 16px;
		font-weight: 500;
	}
	.fanben-text3 {
		color: #8BC56C;
		font-size: 14px;
		font-weight: 400;
		margin-left: 10px;
	}
	.upgrade-view {
		margin-left: 10px;
		width: calc(100vw - 20px);
		border-radius: 8px;
		background:  white;
		margin-top: 10px;
		padding-bottom: 15px;
		overflow: hidden;
	}
	.grade-setion1 {
		background-color: #8BC56C;
		height: 40px;
	}
	.grade-setion1-text1 {
		font-size: 16px;
		color: white;
		font-weight: 500;
		margin-left: 15px;
		line-height: 40px;
	}
	
	.grade-setion1-text2 {
		font-size: 14px;
		color: #FFFFFF;
		font-weight: 400;
		margin-left: 10px;
		line-height: 40px;
	}
	
	.grade-setion2 {
		margin-left: 15px;
		margin-top: 20px;
		display: flex;
		align-items: end;
		margin-right: 15px;
		justify-content: space-between;
	}
	.grade-setion2-left-v {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		min-height: 33px;
		
	}
	.grade-setion2-text1 {
		margin-left: 22px;
		color: #8BC56C;
		font-size: 15px;
		font-weight: 400;
	}
	.grade-setion2-text11 {
		color: #3D3D3D;
		font-size: 15px;
		font-weight: 500;
	}
	.grade-setion2-text2 {
		color: white;
		font-size: 14px;
		font-weight: 500;
	}
	
	.grade-setion3 {
		margin-left: 15px;
		margin-top: 20px;
		display: flex;
		align-items: center;
		margin-right: 15px;
		justify-content: space-between;
	}
	.upgrade-right-view {
		margin-left: 10px;
		width: calc(100vw - 20px);
		border-radius: 8px;
		background: white;
		margin-top: 10px;
		padding-top: 18px;
		padding-bottom: 18px;
	}
	.upgrade-right-heder-view {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}
	
	.upgrade-right-heder-text {
		margin-left: 15px;
		color: #333333;
		font-size: 16px;
		font-weight: 500;
	}
	.right-content-v {
		display: flex;
		flex-wrap: wrap;
		margin-left: 15px;
		margin-right: 15px;
		margin-top: 10px;
	}
	
	.right-item {
		flex: 1;
		display: flex;
		flex-direction: column;
		padding: 10px;
		align-items: center;
		
	}
	
	.right-image {
		width: 44px;
		height: 44px;
		border-radius: 22px;
	}
	
	.right-text1 {
		color: #3D3D3D;
		font-size: 12px;
		margin-top: 10px;
	}
	
	.income-view{
		margin-left: 10px;
		width: calc(100vw - 20px);
		border-radius: 8px;
		background: white;
		margin-top: 10px;
		padding-top: 18px;
		padding-bottom: 18px;
	}
	
	.income-header-v {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}
	
	.income-header-left-v {
		display: flex;
		align-items: center;
		margin-left: 15px;
	}
	.income-title-normal {
		border: 1px solid #8BC56C;
		background-color: white;
		color: #8BC56C;
		text-align: center;
		line-height: 30px;
		width: 76px;
		height: 30px;
		border-radius: 2px;
		margin-right: 10px;
		font-size: 14px;
	}
	
	.income-title-selected {
		
		background-color: #8BC56C;
		color: white;
		text-align: center;
		line-height: 30px;
		width: 76px;
		height: 30px;
		border-radius: 2px;
		margin-right: 10px;
		font-size: 14px;
	}
	.icome-money-title {
		margin-top: 20px;
		width: 100%;
		text-align: center;
		font-size: 14px;
		color: #3D3D3D;
	}
	.icome-money-title2 {
		width: 100%;
		text-align: center;
		font-size: 20px;
		color: #3D3D3D;
		font-weight: 700;
		margin-top: 15px;
	}
	.income-money-detail-v {
		display: flex;
		margin-top: 20px;
		
		padding-bottom: 10px;
		padding-left: 15px;
		padding-right: 15px;
		align-items: center;
		justify-content: space-between;
	}
	
	.incom-money-item {
		background-color: #8BC56C30;
		border-radius: 2px;
		width: 100px;
		display: flex;
		flex-direction: column;
		align-items: center;
	}
	
	.incom-money-item-title-v {
		display: flex;
		align-items: center;
		margin-top: 9px;
	}
	.arrow-or {
		width: 12px;
		height: 12px;
	
		margin-left: 4px;
	}
	.incom-money-item-text {
		font-size: 12px;
		color: #333333;
	}
	.income-money-text2 {
		font-size: 16px;
		color: #8BC56C;
		margin-top: 5px;
		margin-bottom: 7px;
	}
	
	.fans-view {
		margin-top: 10px;
		height: 52px;
		margin-left: 10px;
		width: calc(100vw - 20px);
		border-radius: 8px;
		background-color: white;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}
	.botoom-v {
		height: 20px;
	}
	
	.ppppp-v {
		display: flex;
		flex-direction: column;
	}
	
	.ppppp-vv {
		display: flex;
		flex-direction: column;
	}
	
	.progress-v {
		background-color: #D8D8D8;
		border-radius: 2px;
		height: 17px;
		display: flex;
		align-items: center;
		padding-left: 5px;
		padding-right: 5px;
	}
	
	.progress-v-text1 {
		color: #8BC56C;
		font-size: 8px;
		text-align: center;
	}
	
	.progress-v-text2  {
		line-height: 17px;
		color: #3D3D3D;
		font-size: 8px;
	}
	
	.progress-vv {
		display: flex;
		
	}
	
	.sanjiao-image {
		width: 6.5px;
		height: 5.5px;
		margin-top: -1px;
		margin-left: 5px;
		margin-bottom: 3px;
	}
	
	
</style>
