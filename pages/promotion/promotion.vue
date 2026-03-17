<template>
	<view class="body">
		<u-navbar :title="$t('promotion.daily')" :autoBack="true" bgColor="#ffffff00" class="nav" :rightText="$t('promotion.store')" @rightClick="rightClick">
		</u-navbar>
		<u-tabbar :value="value" @change="tabChange" :fixed="true" :placeholder="true" :safeAreaInsetBottom="true"
			inactiveColor="#333333" activeColor="#8BC56C" class="tab" :border="false">
			<u-tabbar-item :text="$t('promotion.tab1')">
				<image class="tab-image" slot="inactive-icon" src="../../static/tab2_cal.png"></image>
				<image class="tab-image" slot="active-icon" src="../../static/tab2_cal_selected.png"></image>
			</u-tabbar-item>
			<u-tabbar-item :text="$t('promotion.tab2')">
				<image class="tab-image" slot="inactive-icon" src="../../static/tab2_statistics.png"></image>
				<image class="tab-image" slot="active-icon" src="../../static/tab2_statistics_selected.png"></image>
			</u-tabbar-item>
		</u-tabbar>
	
		<block v-if="value == 0">
			<view class="rule-v" @click="ruleClick">
				<view class="rule">{{$t('promotion.rule')}}</view>
			</view>
			<!-- 进度 -->
			<view class="sign-view">
				<block v-for="(item, index) in dailyCount" :key="index">	
					<image class="sign-image" src="../../static/gou_red.png" v-if="item.finish"></image>
					<view v-else class="sign-count">{{item.index}}</view>
					<view class="line" v-if="index != dailyCount.length - 1"></view>
				</block>
			</view>
			
			<!-- 已签到待签到 -->
			<view class="sign-view2">
				<block v-for="(item, index) in dailyCount" :key="index">	
					<view class="text1" v-if="item.finish">{{$t('promotion.signFinish')}}</view>
					<view class="text1" v-else>{{$t('promotion.waitSign')}}</view>
				</block>
			</view>
			
			<!-- 签到多少天 -->
			<view class="sign-total-v">
				<view class="sign-total-left">
					<image src="../../static/sign_cal.png" class="cal-image"></image>
					<view class="sign-total-v-item">
						<view><text class="text2">{{$t('promotion.signFinishSuccess')}}<text class="text3">{{ruleData.clockCount}}</text>{{$t('promotion.day')}}</text></view>
						<view class="text4"></view>
					</view>
				</view>
				<view class="sign-total-right1" v-if="ruleData.isClock">
					{{$t('promotion.signFinish')}}
				</view>
				
				<view class="sign-total-right2" v-else>
					
				</view>
			</view>
			
			<!-- 位置 -->
			<view class="location-v" v-if="officeInfo.inRange">
				<image src="../../static/gou_green2.png" class="gou2-image" ></image>
				<view class="location-text1">{{$t('promotion.inAera')}}</view>
			</view>
			
			<view class="location-v" v-else>
				<image src="../../static/gantanhao_yellow.png" class="gou2-image" ></image>
				<view class="location-text1">{{$t('promotion.outArea')}}</view>
			</view>
			<view class="office" v-if="officeInfo.inRange">{{officeInfo.workroomName}}</view>
			<view class="office2" v-else @click="rightClick">{{$t('promotion.lookOffice')}}</view>
			
			<view class="tip-view">
				<view class="line2"></view>
				<view class="line3"></view>
				<view class="text5">{{$t('promotion.allFinish')}}</view>
				<view class="line4"></view>
				<view class="line5"></view>
			</view>
			<view class="prize-v">
				<view class="prize-view">
					<image src="../../static/prize_icon.png" class="prize-image"></image>
					<view ><text class="text6">{{$t('promotion.officePrize')}}</text><text class="text7">1</text><text class="text8">{{$t('promotion.fen')}}</text></view>
				</view>
			</view>
			
			<!-- 签到 -->
			<view class="sign-btn3" v-if="ruleData.isGet" >{{$t('promotion.got')}}</view>
			<view class="sign-btn1" v-else-if="ruleData.clockCount == ruleData.count && !ruleData.isGet" @click="getPrizeClick">{{$t('promotion.getPrize')}}</view>
			<view class="sign-btn3" v-else-if="ruleData.isClock">{{$t('promotion.signFinish')}}</view>
			<view class="sign-btn2" v-else-if="!ruleData.isClock && !officeInfo.inRange">{{$t('promotion.sign')}}</view>
			<view class="sign-btn1" v-else-if="!ruleData.isClock && officeInfo.inRange" @click="signClick">{{$t('promotion.sign')}}</view>
			
			
			<!-- 返回首页 -->
			<view class="back-btn" @click="backClick">
				<view class="back-text">{{$t('promotion.backHome')}}</view>
				<image src="../../static/arrow-right.png" class="arrow-image"></image>
			</view>
		</block>
		
		<!-- 统计 -->
		<block v-if="value == 1">
			<view class="sign-record-v">
				<u-tabs :list="list1" :scrollable="false" lineColor="#8BC56C" :activeStyle="{color:'#8BC56C'}"
					:current="current" @click="tabChange2"></u-tabs>
					<block v-if="current == 0">
						<uni-table stripe emptyText="">
							<uni-tr>
								<uni-th align="center" width="50" class="table-head-text">{{$t('promotion.signTime')}}</uni-th>
								<uni-th align="center" width="50" class="table-head-text">{{$t('promotion.office')}}</uni-th>
							</uni-tr>
							<!-- 表格数据行 -->
							<block v-for="(item, index) in signList" :key="index">
								<uni-tr>
									<uni-td align="center" class="table-td-text">{{item.createTime}}</uni-td>
									<uni-td align="center" class="table-td-text2">{{item.clockWorkroomName}}</uni-td>
						
								</uni-tr>
							</block>
						</uni-table>
					</block>
					<block v-else-if="current == 1">
						<uni-table stripe emptyText="">
							<uni-tr>
								<uni-th align="center" width="50" class="table-head-text">{{$t('promotion.takeTime')}}</uni-th>
								<uni-th align="center" width="50" class="table-head-text">{{$t('promotion.office')}}</uni-th>
							</uni-tr>
							<!-- 表格数据行 -->
							<block v-for="(item, index) in takeRecord" :key="index">
								<uni-tr>
									<uni-td align="center" class="table-td-text">{{item.getTime}}</uni-td>
									<uni-td align="center" class="table-td-text2">{{item.getWorkroomName}}</uni-td>
						
								</uni-tr>
							</block>
						</uni-table>
					</block>
			</view>
			
		</block>
		
		<!-- 签到完成 -->
		<u-popup :show="openFinsh" mode="center" closeable bgColor="transparent" @close="closeFinish"  :closeOnClickOverlay="false">
			<view class="finish-v">
				<view class="text8">{{$t('promotion.signPromotion')}}</view>
				<view class="text9">{{$t('promotion.finish')}}</view>
				<view class="text10" @click="getPrizeClick">{{$t('promotion.getPrize')}}</view>
			</view>
		</u-popup>
		
		<!-- 当日签到完成 -->
		
		<u-popup :show="openTodayFinsh" mode="center" closeable bgColor="transparent" @close="closeTodayFinish"  :closeOnClickOverlay="true">
			<view class="finish-v2">
				<view class="text11">{{$t('promotion.signFinishSuccess2')}}</view>
				<view class="text16">{{$t('promotion.signFinish')}}<text class="text12">{{ruleData.clockCount}}</text><text class="text13">{{$t('promotion.day')}}</text></view>
				<view class="text14">{{$t('promotion.sign')}}{{ruleData.count}}{{$t('promotion.datGetPrize')}}</view>
				<view class="text15" @click="closeTodayFinish">{{$t('promotion.ok')}}</view>
			</view>
		</u-popup>
		
		<!-- 规则 -->
		<u-popup :show="openRule" mode="center" closeable  @close="closeRule"  :round="20" :closeOnClickOverlay="true">
			<view class="pop-rule-v">
				<view class="pop-rule-title">{{$t('promotion.signRule')}}</view>
				<view class="pop-rule-content"><text>{{ruleData.ruleText}}</text></view>
				<view class="pop-rule-content-time">{{$t('promotion.time')}}：{{ruleData.startDate}}{{$t('promotion.to')}}{{ruleData.endDate}}</view>
				<view class="text15" @click="closeRule">{{$t('promotion.ok')}}</view>
			</view>
		</u-popup>
	</view>
</template>

<script>
	import request from '@/common/request.js';
	export default {
		data() {
			return {
				value: 0,
				dailyCount: [],
				openFinsh: false,
				openTodayFinsh: false,
			
				takeRecord: [],
				list1: [{name: this.$t('promotion.signHistory')},{name: this.$t('promotion.takeHistory')}],
				current: 0,
				openRule:false,
				ruleData: {},
				inAear: false,
				officeInfo: {},
				lat: "",
				lon: "",
				signList: [],
			}
		},
		
		onLoad() {
			
			this.fetchRules();
			this.signHistory();
			this.prizeHistroy();
		},
		
		onShow() {
			this.lat = "";
			this.lon = "";
			if (getApp().globalData.token) {
				this.getLocation()
			}
		},
		
		onReady() {
			
		},
		methods: {
			tabChange(e) {
				console.log(e)
				this.value = e;
			},
			
			rightClick() {
				//工作室
				uni.navigateTo({
					url:'/pages/promotion/store?id=' + this.ruleData.id
				})
			},
			
			tabChange2(item) {
				this.current = item.index;
			},
			
			fetchRules(show) {
				request.promotionRule({}, "", res => {
					if(res.data) {
						this.ruleData = res.data
						let clockCount = res.data.clockCount;
						let needClock = res.data.count - clockCount;
						let progressArray = []
						for (let i = 0; i < 4; i ++) {
							if (needClock <= 0) {
								//全部完成
								progressArray.push({index:1, finish:true})
							}else if (clockCount == 0) {
								//一次都没完成
								progressArray.push({index: i+1, finish:false})
							}else if (needClock == 1) {
								//只差一次完成
								if (i < 3) {
									progressArray.push({index: clockCount - 2 + i, finish:true})
								}else {
									progressArray.push({index: clockCount - 2 + i, finish:false})
								}
								
							}else if (clockCount == 1) {
								//只完成一次
								if (i == 0) {
									progressArray.push({index: index + i, finish:true})
								}else {
									progressArray.push({index: index + i, finish:false})
								}
							}else {
								if (i < 2) {
									progressArray.push({index: clockCount - 1 + i, finish:true})
								}else {
									progressArray.push({index: clockCount - 1 + i, finish:false})
								}
							}
						}
						
						this.dailyCount = progressArray;
						if (show) {
							if (needClock == 0) {
								this.openFinsh = true;
							}else {
								this.openTodayFinsh = true;
							}
						}
						
					}else {
						this.ruleData = {};
						let progressArray = []
						for (let i = 0; i < 4; i ++) { 
							progressArray.push({index: 1 + i, finish:false})
						}
						this.dailyCount = progressArray
					}
					
				})
			},
			
			
			 getLocation() {
				 const __this = this;
			      uni.getLocation({
			        type: 'wgs84', // 返回可以用于uni.openLocation的经纬度，默认为wgs84的gps坐标  gcj02
			        success: (res) => {
			          console.log('当前位置的经度：' + res.longitude);
			          console.log('当前位置的纬度：' + res.latitude);
					  __this.lat = res.latitude;
					  __this.lon = res.longitude;
					  __this.uploadLonLat(res.longitude, res.latitude)
			        },
			        fail: (err) => {
			          console.error('获取位置失败：', err);
					  uni.showToast({
					  	title:this.$t('promotion.locationFail'),
						icon:'none'
					  })
					  
					  // __this.uploadLonLat('112.896739','28.286362')
					  // __this.lat = '28.286362';
					  // __this.lon = '112.896739';
			        }
			      });
			    },
				
				//上传经纬度
				uploadLonLat(lon, lat) {
					let p = "?longitude=" + lon + "&latitude=" + lat
					request.lonLatAear({}, p, res => {
						this.officeInfo = res.data
					})
				},
				
				closeFinish() {
					this.openFinsh = false;
				},
				
				closeTodayFinish() {
					this.openTodayFinsh = false;
				},
				
				backClick() {
					uni.reLaunch({
						url:"/pages/tabbars/home"
					})
				},
				
				ruleClick() {
					this.openRule = true;
				},
				
				closeRule(){
					this.openRule = false;
				},
				
				//签到
				signClick() {
					if (this.lat && this.lon && this.officeInfo.workroomId) {
						let p = "?latitude=" + this.lat + "&longitude=" + this.lon + "&workroomId=" + this.officeInfo.workroomId
						request.promotionSign({}, p, res => {
							if (res.data) {
								this.fetchRules("show")
								this.signHistory();
							}
						})
					}else {
						uni.showToast({
							title:this.$t('promotion.tip3'),
							icon:"none"
							
						})
					}
					
				},
				
				//领取奖品
				getPrizeClick() {
					this.closeFinish();
					const __this = this;
					if (this.lat && this.lon && this.officeInfo.workroomId) {  
						let tips = this.$t('promotion.tip4') + this.officeInfo.workroomName + this.$t('promotion.tip5');
						uni.showModal({
							content: tips,
							confirmColor: '#8BC56C',
							success: function(res) {
								if (res.confirm) {
									let p = "?latitude=" + __this.lat + "&longitude=" + __this.lon + "&workroomId=" + __this.officeInfo.workroomId
									request.takePrize({}, p, res => {
										if(res.data) {
											uni.showToast({
												title:__this.$t('takePrizeSucess'),
												icon:'success'
											})
											__this.fetchRules();
											__this.prizeHistroy();
										}
									})
								} else if (res.cancel) {
										
								}
							}
						});
					}else {
						uni.showToast({
							title:this.$t('promotion.tip6'),
							icon:'none'
						})
					}
					
					
				},
				
				//获取打卡记录
				signHistory() {
					request.promotionHostory({}, "", res => {
						if (res.data) {
							this.signList = res.data
						}else {
							this.signList = [];
						}
					})
				},
				
				//获取奖品领取记录
				prizeHistroy() {
					request.pirzeHistory({}, "", res => {
						this.takeRecord = res.data
						
					})
				},
		}
	}
</script>

<style scoped>
	.body {
		background-image: url('/static/daily_bg.png');
		background-size: cover;
		background-repeat: no-repeat;
		background-position: center;
		min-height: 100vh;
	}
	.nav ::v-deep .u-navbar__content__title {
		color: #fff !important;
	}
	
	.nav ::v-deep uni-text{
		color: #fff !important;
	}
	.tab-image {
		width: 24px;
		height: 24px;
	}

	.tab ::v-deep .u-tabbar__content {
		background: #ffffff50 !important;
	}
	.rule-v {
		margin-top: 40px;
		display: flex;
	}
	.rule {
		padding: 6px 10px 6px 10px;
		height: 14px;
		font-size: 10px;
		color: white;
		border-radius: 0px 24px 24px 0px;
		background-color: #ffffff30;
	}
	.sign-view {
		margin-left: 25px;
		margin-right: 25px;
		width: calc(100vw-50px);
		margin-top: 30px;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}
	.sign-image {
		width: 28px;
		height: 28px;
		flex-shrink: 0;
	}
	.sign-count {
		width: 28px;
		height: 28px;
		border-radius: 14px;
		background-color: #FFDEAC;
		color: white;
		text-align: center;
		font-size: 18px;
		font-weight: 700;
		line-height: 28px;
		flex-shrink: 0;
	}
	.line {
		height: 4px;
		background-color: #ffffff30;
		flex-grow: 1;
	}
	.sing-content-item {
		display: flex;
		align-items: center;
		flex-direction: column;
	}
	.text1 {
		font-size: 12px;
		color: white;
		margin-top: 5px;
	}
	
	.sign-view2 {
		margin-left: 25px;
		margin-right: 25px;
		width: calc(100vw-50px);
		margin-top: 3px;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}
	
	.sign-total-v {
		background-image: url('/static/sign_bg_2.png');
		background-size: cover;
		background-repeat: no-repeat;
		background-position: center;
		width: 365px;
		height: 114px;
		margin-left: calc((100vw - 365px )/ 2.0);
		margin-top: 22px;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}
	
	.cal-image {
		width: 41px;
		height: 48px;
		
	}
	.text2 {
		font-size: 16px;
		color: #333333;
		font-weight: 500;
	}
	.text3 {
		font-size: 16px;
		color: #F70C11;
		font-weight: 400;
	}
	.text4 {
		margin-top: 3px;
		font-size: 14px;
		color: #999999;
		font-weight: 400;
	}
	.sign-total-v-item {
		margin-left: 10px;
	}
	
	.sign-total-left {
		margin-left: 43px;
		display: flex;
		align-items: center;
	}
	.sign-total-right1 {
		width: 68px;
		height: 28px;
		margin-right: 43px;
		background-color: #D8D8D8;
		color: white;
		text-align: center;
		line-height: 28px;
		font-size: 13px;
	}
	
	.sign-total-right2 {
		width: 68px;
		height: 28px;
		margin-right: 43px;
		background: linear-gradient(316deg, #4181FF 11%, #99BAFF 81%);
		color: white;
		text-align: center;
		line-height: 28px;
		font-size: 13px;
	}
	.location-v {
		margin-top: 20px;
		display: flex;
		align-items: center;
		justify-content: center;
	}
	.gou2-image {
		width: 16px;
		height: 16px;
	}
	.location-text1 {
		margin-left: 4px;
		color: #8BC56C;
		font-size: 14px;
	}
	
	.office {
		margin-top: 5px;
		color: #8BC56C;
		font-size: 14px;
		text-align: center;
	}
	
	.office2 {
		margin-top: 5px;
		color: #346AFF;
		font-size: 14px;
		text-align: center;
	}
	.tip-view {
		margin-top: 40px;
		display: flex;
		align-items: center;
		justify-content: center;
	}
	.line2 {
		width: 2px;
		height: 8px;
		background-color: #BB7F1B;
	}
	.line3 {
		width: 2px;
		height: 12px;
		margin-left: 4px;
		background-color: #BB7F1B;
	}
	.text5 {
		color: #BB7F1B;
		font-size: 20px;
		font-weight: 500;
		margin-left: 13px;
	}
	.line4 {
		width: 2px;
		height: 12px;
		margin-left: 13px;
		background-color: #BB7F1B;
	}
	.line5 {
		width: 2px;
		height: 8px;
		margin-left: 4px;
		background-color: #BB7F1B;
	}
	.prize-view {
		box-shadow: 4px 4px 4px 4px rgba(187, 127, 27, 0.2);
		background-color: white;
		padding-left: 20px;
		padding-top: 8px;
		padding-bottom: 8px;
		padding-right: 20px;
		display: flex;
		align-items: center;
	}
	.prize-v {
		margin-top: 20px;
		display: flex;
		align-items: center;
		justify-content: center;
	}
	.prize-image {
		width: 38px;
		height: 38px;
	}
	
	.text6 {
		margin-left: 14px;
		font-size: 16px;
		font-weight: 700;
		color: #999999;
	}
	.text7 {
		margin-left: 3px;
		font-size: 24px;
		font-weight: 700;
		color: #FF8624;
	}
	.text8 {
		margin-left: 3px;
		font-size: 15px;
		font-weight: 700;
		color: #FF8624;
	}
	.sign-btn1 {
		width: 276px;
		height: 45px;
		background-color: #8BC56C;
		border-radius: 2px;
		font-size: 18px;
		text-align: center;
		color: white;
		line-height: 45px;
		margin-top: 37px;
		margin-left: calc((100vw - 276px) / 2);
	}
	
	.sign-btn2 {
		width: 276px;
		height: 45px;
		background-color: #8BC56C30;
		border-radius: 2px;
		font-size: 18px;
		text-align: center;
		color: white;
		line-height: 45px;
		margin-top: 37px;
		margin-left: calc((100vw - 276px) / 2);
	}
	
	.sign-btn3 {
		/* transform: rotate(-10deg); */
		width: 276px;
		height: 45px;
		background-color: #D8D8D8;
		border-radius: 2px;
		font-size: 18px;
		text-align: center;
		color: white;
		line-height: 45px;
		margin-top: 37px;
		margin-left: calc((100vw - 276px) / 2);
	}
	
	.back-btn {
		margin-top: 14px;
		width: 276px;
		height: 45px;
		margin-left: calc((100vw - 276px) / 2);
		display: flex;
		align-items: center;
		justify-content: center;
	}
	.back-text {
		font-size: 18px;
		color: #999999;
	}
	
	.arrow-image {
		width: 16px;
		height: 16px;
		margin-left: 3px;
	}
	.finish-v {
		background-image: url('/static/sign_finish_bg.png');
		background-size: cover;
		background-repeat: no-repeat;
		background-position: center;
		width: 280px;
		height: 304px;	
		align-items: center;
	
		display: flex;
		flex-direction: column;
	}
	
	.text8 {
		margin-top: 100px;
		background: linear-gradient(180deg, #F70C11 0%, #FF9282 98%);
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
		text-fill-color: transparent;
		font-size: 30px;
		font-weight: bold;
		transform: rotate(-12deg);
	}
	
	.text9 {
		background: linear-gradient(180deg, #F70C11 0%, #FF9282 98%);
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
		text-fill-color: transparent;
		font-size: 30px;
		font-weight: bold;
		transform: rotate(-12deg);
	}
	
	.text10 {
		font-weight: 700;
		font-size: 20px;
		color: white;
		margin-top: 80px;
	}
	
	
	.finish-v2 {
		margin-top: 40px;
		background-image: url('/static/sign_success_bg.png');
		background-size: cover;
		background-repeat: no-repeat;
		background-position: center;
		width: 280px;
		height: 410px;	
		margin-left: 40px;
		margin-right: 40px;
		align-items: center;
		margin-bottom: 40px;
		display: flex;
		flex-direction: column;
	}
	.text11 {
		font-size: 24px;
		font-weight: 500;
		color: #333333;
		margin-top: 170px;
	}
	
	.text16 {
		margin-top: 26px;
		font-size: 16px;
		font-weight: 500px;
		color: #3D3D3D;
	}
	
	.text12 {
		font-size: 26px;
		font-weight: 700;
		color: #F70C11;
	}
	
	.text13{
		font-size: 22px;
		font-weight: 500px;
		color: #F70C11;
	}
	.text14 {
		margin-top: 10px;
		font-size: 12px;
		color: #666666;
	}
	
	.text15 {
		background: linear-gradient(180deg, #F0B061 1%, #EDBE84 49%, #FFD49E 99%);
		border-radius: 2px;
		font-size: 12px;
		color: #333333;
		text-align: center;
		width: 152px;
		height: 32px;
		line-height: 32px;
		margin-top: 40px;
	}
	
	.sign-record-v {
		background-color: white;
		margin-top: 30px;
		border-radius: 10px;
		margin-left: 10px;
		width: calc(100vw - 20px);
		overflow: hidden;
	}
	
	.table-head-text {
		font-size: 16px;
		font-weight: 500;
		color: black;
		height: 44px;
	}
	.table-td-text {
		color: #333333;
		font-size: 12px;
	}
	.table-td-text2 {
		color: #8BC56C;
		font-size: 14px;
	}
	.pop-rule-v {
		width: 300px;
		padding: 20px;
		border-radius: 20px;
		display: flex;
		flex-direction: column;
		align-items: center;
		background: linear-gradient(135deg, #8BC56C 0%, #FEF9E3 58%, #D5F6FC 99%);
	}
	
	.pop-rule-title {
		margin-top: 10px;
		font-size: 17px;
		color: #333333;
		font-weight: bold;
	}
	
	.pop-rule-content {
		width: 280px;
		font-size: 15px;
		color: #333333;
		margin-top: 20px;
	}
	
	.pop-rule-content-time {
		width: 280px;
		font-size: 13px;
		color: #333333;
		margin-top: 10px;
	}
</style>