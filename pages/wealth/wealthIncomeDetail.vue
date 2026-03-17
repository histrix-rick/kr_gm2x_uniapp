<template>
	<view>
		<view class="header-v">
			<view class="gap-v"></view>
			<view class="user-info-view">
				<view class="info-left-view">
					<image class="user-pic" mode="aspectFill" :src="userInfo.headUrl ? userInfo.headUrl : '../../static/pic_p.png'"></image>
					<view class="user-name" v-if="userInfo.nickname">{{userInfo.nickname}}</view>
					<view class="user-name" v-else>{{userInfo.account}}</view>
				</view>
				<view class="text1">{{$t('wealthIncome.yestory')}}{{incomeString1}}</view>
			</view>
			<view class="text2">{{$t('wealthIncome.incomeTotal')}}</view>
			<view class="text3">{{formatCurrency(incomTotalInfo.totalIncome)}}</view>
			<image src="../../static/arrow-right-double.png" class="arrow-r-d"></image>
			<image src="../../static/arrow-right-double.png" class="arrow-l-d"></image>
			<scroll-view scroll-x="true" class="h-srollv">
				<block v-for="(item, index) in list" :key="index">
					<view class="h-item-v">
						<view class="h-item-v-text">{{item.incomeType}}</view>
						<view class="h-item-v-text2">{{formatCurrency(item.amount)}}</view>
					</view>
					<view class="line" v-if="index != list.length - 1"></view>
				</block>
				
			</scroll-view>
		</view>
		
		<view class="detail-header-v">
			<view class="header-text1">{{$t('wealthIncome.incomeDetail')}}</view>
			<view class="detail-v-head" @click="showCateAlert">
				<image src="../../static/sanjiaoxing.png" class="sanjiao"></image>
				<view class="header-text2">{{cateInfo.name}}</view>
			</view>
		</view>

		<uni-table stripe emptyText="">
			<uni-tr>
				<uni-th align="center" width="50" class="table-head-text">{{$t('wealthIncome.incomeType')}}</uni-th>
				<uni-th align="center" width="50" class="table-head-text">{{$t('wealthIncome.money')}}</uni-th>
				<uni-th align="center" width="50" class="table-head-text">{{$t('wealthIncome.time')}}</uni-th>
			</uni-tr>
			<!-- 表格数据行 -->
			<block v-for="(item, index) in incomeInfo" :key="index">
				<uni-tr>
					<uni-td align="center" class="table-td-text">{{item.incomeType}}</uni-td>
					<uni-td align="center" class="table-td-text">{{formatCurrency(item.amount)}}</uni-td>
					<uni-td align="center" class="table-td-text">{{item.createTime}}</uni-td>
				</uni-tr>
			</block>
		</uni-table>


		<u-popup :show="showCate" mode="bottom" closeable :closeOnClickOverlay="true" @close="closeCate">
			<view class="cate-v">
				<view class="cate-head-v">{{$t('wealthIncome.chosseType')}}</view>
				<view class="cate-main-v">
					<view v-for="(item, index) in items" :key="index"
						:class="item.selected ? 'cate-item-v-seted' : (item.name ? 'cate-item-v' : 'cate-item-v-tran')"
						@click="chooseCate(item)">
						{{item.name}}
					</view>
				</view>
			</view>
		</u-popup>
	</view>
</template>

<script>
	import request from '@/common/request.js';

	export default {
		data() {
			return {
				list: [],
				showCate: false,
				items: [],
				incomeInfo: [],
				cateInfo: {},
				userInfo: getApp().globalData.userInfo,
				incomTotalInfo: {},
				type:"", //1-今日 2-当月 3-所有 空-所有
				end: "",
				endTime: "",
				startTime: "",
				
			}
		},
		
		computed: {
			incomeString1() {
				let a = parseFloat(this.incomTotalInfo.todayIncome) - parseFloat(this.incomTotalInfo.yesterdayIncome);
				let s = this.formatCurrency(a);
				if (a >= 0) {
					 return "+" + s
				}
				return s
			},
			
			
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
			}
			
			this.fetchDetail();
			this.fetchIncomeInfo();
			this.fetchIncomType();
			this.items = [{
					name: this.$t('wealthIncome.cateAll'),
					selected: true,
					moneyType: '',
				}, {
					name: this.$t('wealthIncome.cateOne'),
					selected: false,
					moneyType: "recommend_bonus"
				}, {
					name: this.$t('wealthIncome.cateTwo'),
					selected: false,
					moneyType: 'team_bonus'
				},
				{
					name: this.$t('wealthIncome.cateThree'),
					selected: false,
					moneyType: 'leader_bonus'
				}, {
					name: this.$t('wealthIncome.cateFour'),
					selected: false,
					moneyType: 'buy_return_bonus'
				}, {
					name: this.$t('wealthIncome.cateFive'),
					selected: false,
					moneyType: 'collector_bonus'
				}
			]
			this.cateInfo = this.items[0]
		},

		methods: {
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
				this.fetchDetail(item.moneyType)
			},
			
			showCateAlert() {
				this.showCate = true;
			},
			
			closeCate() {
				this.showCate = false;
			},
			
			fetchDetail(type) {
				let p = "";
				if (type) {
					p = "?incomeType=" + type
				}
				
				if (this.type == 3) {
					
				}else {
					let start = new Date(this.startTime).getTime();
					let end = new Date(this.endTime).getTime();
					if (p) {
						 p = p + "&startTime=" + start + "&endTime=" + end 
					}else {
						p = "?startTime=" + start + "&endTime=" + end 
					}
				}
				
				request.userIncomeDetail({}, p, res => {
					this.incomeInfo = res.data;
				})
			},
			
			//收益信息
			fetchIncomeInfo() {
				request.userIncomeInfo({}, "", res => {
					this.incomTotalInfo = res.data
				})
			},
			
			//分类的总额
			fetchIncomType() {
				let p = "";
				if (this.type == 3) {
					
				}else {
					let start = new Date(this.startTime).getTime();
					let end = new Date(this.endTime).getTime();
					p = "?startTime=" + start + "&endTime=" + end 
				}
				request.userIncomeType({}, p, res => {
					let data = res.data
					data.forEach(item => {
						item.incomeTypeString = this.incomeType(item.incomeType)
					})
					this.list = data;
				})
			},
			
			incomeType(type) {
				if (type == "recommend_bonus") {
					return this.$t('wealthIncome.cateOne')
				}else if (type == "team_bonus") {
					return this.$t('wealthIncome.cateTwo')
				}else if (type == "leader_bonus") {
					return this.$t('wealthIncome.cateThree')
				}else if (type == "buy_return_bonus") {
					return this.$t('wealthIncome.cateFour')
				}else if (type == "collector_bonus") {
					return this.$t('wealthIncome.cateFive')
				}
				return ""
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
	.header-v {
	/* 	background-image: url('/static/wealth_detail_bg.png');
		background-size: cover;
		background-repeat: no-repeat;
		background-position: center; */
		background-color: #2E303A;
	}
	
	.gap-v {
	
		height: 17px;
	}

	.user-info-view {
		display: flex;
		width: 100%;
		justify-content: space-between;
		align-items: center;
	}

	.info-left-view {
		margin-left: 15px;
		display: flex;
		align-items: center;
	}

	.user-pic {
		width: 36px;
		height: 36px;
		border-radius: 18px;
		background-color: white;
	}

	.user-name {
		margin-left: 10px;
		color: white;
		font-size: 16px;
	}

	.text1 {
		font-size: 12px;
		color: white;
		margin-right: 15px;
	}

	.text2 {
		width: 100%;
		text-align: center;
		font-size: 12px;
		color: white;
		margin-top: 17px;
	}

	.text3 {
		width: 100%;
		text-align: center;
		font-size: 28px;
		color: white;
		margin-top: 13px;
		font-weight: 700;
	}

	.h-srollv {
		width: 100vw;
		height: 57px;
		margin-top: 15px;
		background: #ffffff10;
		white-space: nowrap;

	}

	.item-v {
		display: flex;
	}

	.h-item-v {
		display: inline-block;
		width: 50%;
		height: 57px;

	}

	.h-item-v-text {
		margin-top: 7px;
		width: 100%;
		color: white;
		font-size: 12px;
		text-align: center;
	}

	.h-item-v-text2 {
		margin-top: 8px;
		width: 100%;
		color: white;
		font-size: 14px;
		text-align: center;
	}

	.line {
		display: inline-block;
		width: 1px;
		height: 30px;
		background-color: white;
		margin-bottom: 5px;
	}

	.detail-header-v {
		display: flex;
		align-items: center;
		padding-left: 15px;
		padding-right: 15px;
		justify-content: space-between;
		height: 52px;
		background-color: white;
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
	}

	.header-text1 {
		font-size: 16px;
		font-weight: 500;
		color: #333333;
	}

	.header-text2 {
		color: #999999;
		font-size: 14px;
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
		width: 110px;
		height: 57px;
		background-color: #F7F7F7;
		border-radius: 4px;
		text-align: center;
		line-height: 57px;
		color: #222222;
		font-size: 13px;
	}

	.cate-item-v-seted {
		margin-top: 10px;
		width: 110px;
		height: 57px;
		border-radius: 4px;
		text-align: center;
		line-height: 57px;
		font-size: 13px;
		background-color: #8BC56C;
		color: white;
	}

	.cate-item-v-tran {
		opacity: 0;
		margin-top: 10px;
		width: 110px;
		height: 57px;
		background-color: #F7F7F7;
		border-radius: 4px;
		text-align: center;
		line-height: 52px;
		color: #222222;
		font-size: 13px;
	}
	.arrow-r-d {
		width: 16px;
		height: 16px;
		position: absolute;
		right: 7px;
		top: 174px;
	}
	
	.arrow-l-d {
		width: 16px;
		height: 16px;
		position: absolute;
		left: 7px;
		top: 174px;
		transform: scaleX(-1);
	}
</style>