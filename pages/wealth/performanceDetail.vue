<template>
	<view>
		<view class="header">
			<view class="gap-v"></view>
			<view class="header-info-v">
				<view class="header-left-v">
					<image class="user-pic" mode="aspectFill" :src="userInfo.headUrl ? userInfo.headUrl : '../../static/pic_p.png'"></image>
					<view class="header-left-info2">
						<view class="name" v-if="userInfo.nickname">{{userInfo.nickname}}</view>
						<view class="name" v-else>{{userInfo.account}}</view>
						<view class="vip-v">
							<image class="vip-img" src="../../static/green_vip_label.png"></image>
							<view class="vip-text">{{mineLevel}}</view>
						</view>
					</view>
				</view>
				<view class="header-right-v">
					<view class="text1">{{$t('performance.total')}}</view>
					<view class="text2">{{formatCurrency(perforInfo.totalPerformance)}}</view>
				</view>
			</view>
			<view class="gap-v"></view>
		</view>
		<view class="date-picker-view" v-show="canEditData">
			<view class="time-text-v">
				<view class="time-text">{{$t('performance.startTime')}}</view>
				<view class="time-text">{{$t('performance.endTime')}}</view>
			</view>
			<view class="time-text-v">
				<view class="date-v">
					<view class="picker-v">
						<uni-datetime-picker type="date" :clear-icon="false" v-model="startTime"
							@change="startTimeChange" />
					</view>
				</view>
				<view class="date-v">
					<view class="picker-v">
						<uni-datetime-picker type="date" :clear-icon="false" v-model="endTime" :end="end" @change="endTimeChange"/>
					</view>
				</view>
			</view>
		</view>
		<view class="gap2"></view>
		<view class="detail-header">{{$t('performance.detail')}}</view>
		
		<uni-table stripe emptyText="">
			<uni-tr>
				<uni-th align="center" width="50" class="table-head-text">{{$t('performance.time')}}</uni-th>
				<uni-th align="center" width="50" class="table-head-text">{{$t('performance.count')}}</uni-th>
				<uni-th align="center"  width="50"class="table-head-text">{{$t('performance.dayTotal')}}</uni-th>
			</uni-tr>
			<!-- 表格数据行 -->
			<block v-for="(item, index) in performanceInfo" :key="index">
				<uni-tr>
					<uni-td align="center" class="table-td-text">{{item.time}}</uni-td>
					<uni-td align="center" class="table-td-text">{{formatCurrency(item.orderCount)}}</uni-td>
					<uni-td align="center" class="table-td-text2">{{formatCurrency(item.performance)}}</uni-td>
				</uni-tr>
			</block>
		</uni-table>
	</view>
</template>

<script>
		import request from '@/common/request.js';
		
	export default {
		data() {
			return {
				userInfo: getApp().globalData.userInfo,
				startTime: "",
				endTime: "",
				end:"",
				performanceInfo: [],
				perforInfo: {},
				type:"", //1-今日 2-当月 3-所有 空-所有
				canEditData: false,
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
			}
		},
		
		onLoad(options) {
			this.type = options.type;
			if (this.type == 1) {
				const now = new Date();
				this.end = now.getTime() 
				this.endTime = this.end
				
				this.startTime = this.endTime
			}else if (this.type == 2) {
				const now = new Date();
				this.end = now.getTime() 
				this.endTime = this.end
				const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
				this.startTime = firstDayOfMonth.getTime()
			}else {
				const now = new Date();
				this.end = now.getTime() 
				this.endTime = this.end
				const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
				this.startTime = firstDayOfMonth.getTime()
				this.canEditData = true;
			}
			
			this.fetchInfo()
			this.fetchPerfInfo()
		},
		
		methods: {
			startTimeChange(e) {
				const start = new Date(e).getTime();
				const end = new Date(this.endTime).getTime(); 
				if (start > end) {
					uni.showToast({
						title:this.$t('performance.tip1'),
						icon:"none"
					})
				}else {
					this.fetchInfo()
				}
			},
			
			endTimeChange(e) {
				const start = new Date(e).getTime();
				const end = new Date(this.endTime).getTime(); 
				if (start > end) {
					uni.showToast({
						title:this.$t('performance.tip1'),
						icon:"none"
					})
				}else {
					this.fetchInfo()
				}
			},
			
			fetchInfo() {
				let start = new Date(this.startTime).getTime();
				let end = new Date(this.endTime).getTime();
				let p = "?startTime=" + start + "&endTime=" + end + "&pageNum=1&pageSize=10000"
				request.userPerformanceDetail({},p, res => {
					if (res.data) {
						res.data.reverse()
					}
					this.performanceInfo = res.data;
				})
			},
			
			//业绩信息
			fetchPerfInfo(){
				request.userPerforInfo({}, "", res => {
					this.perforInfo = res.data;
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
		}
	}
</script>

<style scoped>
	.header {
	/* 	background-image: url('/static/wealth_detail_bg.png');
		background-size: cover;
		background-repeat: no-repeat;
		background-position: center; */
		background-color: #2E303A;
	}

	.gap-v {
		height: 17px;
	}

	.header-info-v {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding-left: 15px;
		padding-right: 15px;
	}

	.header-left-v {
		display: flex;
		align-items: center;
	}

	.user-pic {
		width: 52px;
		height: 52px;
		border-radius: 26px;
		background-color: white;
	}

	.header-left-info2 {
		margin-left: 10px;
	}

	.name {
		font-size: 16px;
		font-weight: 500;
		color: white;
	}

	.vip-v {
		margin-top: 10px;
		height: 18px;
		border-radius: 9px;
		background-color: white;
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
		color: #8BC56C;
		font-size: 11px;
	}

	.header-right-v {}

	.text1 {
		font-size: 12px;
		color: white;
	}

	.text2 {
		font-size: 20px;
		font-weight: 700;
		color: white;
		margin-top: 10px;
	}

	.time-text-v {
		display: flex;
		align-items: center;
	}

	.time-text {
		flex: 1;
		height: 50px;
		line-height: 50px;
		font-size: 15px;
		color: #191919;
		text-align: center;
	}

	.date-v {
		flex: 1;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.picker-v {
		width: 138px;
		height: 36px;
		background-color: #F6F7F9;
	}
	.gap2 {
		background-color: #F6F7F9;
		height: 10px;
	}
	.date-picker-view {
		padding-bottom: 10px;
	}
	.detail-header {
		height: 52px;
		margin-left: 15px;
		line-height: 52px;
		color: #333333;
		font-size: 16px;
		font-weight: 500;
	}
	.table-head-text {
		font-size: 16px;
		font-weight: 500;
		color: black;
		height: 44px;
	}
	
	.table-td-text {
		font-size: 14px;
		font-weight: 400;
		height: 44px;
		color: black;
	}
	
	.table-td-text2 {
		font-size: 14px;
		font-weight: 400;
		height: 44px;
		color: #8BC56C;
	}
</style>