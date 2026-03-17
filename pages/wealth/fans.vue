<template>
	<view class="body">
		<view class="gpa"></view>
		<view class="content-v">
			<view class="header-v">
				<view class="header-text1" >{{$t('fans.mineFans')}}</view>
				<view class="header-text1">{{$t('fans.gong')}}{{fansData.length}}{{$t('fans.ren')}}</view>
			</view>
			<uni-table stripe emptyText="" >
				<uni-tr>
					<uni-th align="center" width="50" class="table-head-text">{{$t('fans.account')}}</uni-th>
					<!-- <uni-th align="center" width="50"  class="table-head-text">{{$t('fans.upAccount')}}</uni-th> -->
					<uni-th align="center" width="50" class="table-head-text">{{$t('fans.registTime')}}</uni-th>
					<!-- <uni-th align="center" width="50" class="table-head-text">{{$t('fans.op')}}</uni-th> -->
				</uni-tr>
				<!-- 表格数据行 -->
				<block v-for="(item, index) in fansData" :key="index">
					<uni-tr >
						<uni-td align="center"  class="table-td-text">{{item.account}}</uni-td>
						<!-- <uni-td align="center" class="table-td-text">{{item.parentAccount}}</uni-td> -->
						<uni-td align="center"  class="table-td-text">{{item.registrationTime}}</uni-td>
						<!-- <uni-td align="center"  :class="item.canOperate ? 'table-td-text3': 'table-td-text2'" @click.native="opClick(item)">{{$t('fans.opBtn')}}</uni-td>
					 --></uni-tr>
				</block>
			</uni-table>
		</view>
	</view>
</template>

<script>
	import request from '@/common/request.js';
	export default {
		data() {
			return {
				fansData: [],
			}
		},
		onLoad() {
			
		},
		
		onShow() {
			this.fetchData();
		},
		methods: {
			
			fetchData() {
				request.myFansList({}, "", res => {
					this.fansData = res.data
				})
			},
			
			opClick(item) {
				if (item.canOperate) {
					uni.navigateTo({
						url:"/pages/wealth/opFans",
						success: function(res) {
							res.eventChannel.emit('fansInfo', {
								data: item,
							})
						}
					})
				}
			},
		}
	}
</script>

<style scoped>
	.body {
		background-color: #F6F7F9;
		min-height: 100vh;
	}

	.gpa {
		height: 10px;
	}

	.content-v {
		border: 1px solid #EDEEF0;
		border-radius: 8px;
		width: calc(100vw - 20px);
		background-color: white;
		margin-left: 10px;
		overflow: hidden;
	}

	.header-v {
		display: flex;
		height: 36px;
		background-color: #CCDA82;
		align-items: center;
		justify-content: space-between;
		padding-left: 15px;
		padding-right: 15px;
	}

	.header-text1 {
		color: #333333;
		font-size: 14px;
	}

	.table-head-text {
		font-size: 14px;
		font-weight: 400;
		color: #333333;
		height: 44px;
	}

	.table-td-text {
		font-size: 12px;
		font-weight: 400;
		height: 44px;
		color: #333333;
	}
	
	.table-td-text2 {
		font-size: 12px;
		font-weight: 400;
		height: 44px;
		color: #999999;
	}
	
	.table-td-text3 {
		font-size: 12px;
		font-weight: 400;
		height: 44px;
		color: #346AFF;
	}
</style>