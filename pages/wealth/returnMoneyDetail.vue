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
				<view class="text1"></view>
			</view>
			<!-- <view class="text2">{{$t('returnMoney.tip1')}}</view> -->
			<view class="text3">{{formatCurrency(returnInfo.buyReturnBonus)}}</view>
			<!-- <view class="text4-v">
				<image src="../../static/wealth_warn_icon.png" class="warm-image"></image>
				<view class="text4">{{$t('returnMoney.tip2')}}</view>
			</view> -->
			<view class="money-v">
				<view class="money-text1"><text class="text5">{{$t('returnMoney.costMoney')}}</text><text class="text6">{{formatCurrency(returnInfo.buyAmount)}}</text></view>
				<!-- <view class="money-text1"><text class="text5">{{$t('returnMoney.returnMoney')}}</text><text class="text6">{{formatCurrency(returnInfo.buyReturned)}}</text></view>
			 --></view>
		</view>
		
		<uni-table stripe emptyText="">
			<uni-tr>
				<uni-th align="center" width="80" class="table-head-text">{{$t('returnMoney.returnMoney2')}}</uni-th>
				<uni-th align="center" width="50" class="table-head-text">{{$t('returnMoney.time')}}</uni-th>
			</uni-tr>
			<!-- 表格数据行 -->
			<block v-for="(item, index) in returnInfo.details" :key="index">
				<uni-tr>
					<uni-td align="center" class="table-td-text">{{formatCurrency(item.amount)}}</uni-td>
					<uni-td align="center" class="table-td-text">{{item.time}}</uni-td>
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
				returnInfo: {},
			
			}
		},
		
		onLoad() {
				this.fetchMoneyReturnInfo()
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
			
			//获取返现信息
			fetchMoneyReturnInfo() {
				request.userMoneyReturn({}, "", res => {
					this.returnInfo = res.data
				})
			},
		}
	}
</script>

<style scoped>
	.header-v {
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
	.text4-v {
		margin-top: 15px;
		display: flex;
		align-items: center;
		justify-content: center;
	}
	.warm-image {
		width: 12px;
		height: 12px;
		margin-right: 3px;
	}
	.text4 {
		font-size: 12px;
		color: white;
	}
	.money-v {
		background-color: #ffffff10;
		margin-top: 20px;
		display: flex;
		height: 36px;
	}
	.money-text1 {
		display: flex;
		align-items: center;
		justify-content: center;
		height: 36px;
		flex: 1;
		text-align: center;
	}
	.text5 {
		font-size: 14px;
		color: white;
		line-height: 36px;
	}
	.text6 {
		margin-left: 10px;
		font-size: 18px;
		color: white;
		font-weight: 700;
		line-height: 36px;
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
</style>
