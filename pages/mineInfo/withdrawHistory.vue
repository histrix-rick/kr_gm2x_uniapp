<template>
    <view class="body">
		<block v-if="detailData.length > 0">
			<scroll-view scroll-y class="scol" @scrolltolower="fetchMore" :style="{ height: scrollHeight }">
				<view v-for="(item, index) in detailData" :key="index" class="item-content" @click="toDetail(item)">
				    <view class="item-view">
				        <view class="text1">{{ item.bankName }}</view>
						<view v-if="item.applyStatus == 1" class="text4">{{$t('withdrawHistory.step1')}}</view>
						<view v-else-if="item.applyStatus == 2" class="text5">{{$t('withdrawHistory.step2')}}</view>
						<view v-else-if="item.applyStatus == 3" class="text6">{{$t('withdrawHistory.step3')}}</view>
				    </view>
					<view class="item-view2">
						<view class="text2">{{ item.applyMoney }}<text class="text3">({{$t('withdrawHistory.fee')}}：{{item.fee}})</text></view>
						 <view class="text3">{{ item.createTime }} </view>
					</view>
				</view>
				<view class="all-finish" v-if="this.noMore">{{$t('orderlist.allLoad')}}</view>
			</scroll-view>
		</block>
		

		<block v-else>
			<view class="empyt-view">
				<image src="../../static/empty.png" class="empty-img"></image>
				<view class="empty-text">{{$t('withdraw.empty')}}</view>
			</view>
		</block>
    </view>
</template>

<script>
import request from '@/common/request.js';

export default {
    data() {
        return {
            detailData: [],
			pageIndex: 1,
			loading: false,
			scrollHeight:"",
			noMore : false,
        }
    },
    onLoad(options) {
        this.fetchDetailInfo(1);
		const {
			windowHeight,
			windowBottom,
			windowTop,
		} = uni.getSystemInfoSync();
		this.scrollHeight = windowHeight - windowTop - windowBottom + "px";
    },
	
    methods: {
        fetchDetailInfo(index) {
			this.loading = true;
           let p = "?pageSize=30&pageNum=" + index
            request.withdrawHistory({}, p, res => {
                let data = res.data;
				
				if (index == 1) {
					this.detailData = data;
				}else {
					this.detailData = this.detailData.concat(data)
				}
				this.loading = false;
				this.pageIndex = index
				if (res.data.length < 20) {
					this.noMore = true
				}
            }, e => {
				this.loading = false;
			})
        },
		
		fetchMore() {
			if (!this.loading && !this.noMore) {
				let i = this.pageIndex + 1;
				this.fetchDetailInfo(i)
			}
		},
		
		toDetail(item) {
			uni.navigateTo({
				url:"/pages/mineInfo/withdrawHistoryDetail",
				success: function(res) {
					res.eventChannel.emit('historyInfo', {
						data: item
					})
				}
			})
		},

    }
}
</script>

<style scoped>
.body {
    
}
.scol {
	
}

.item-content {
    border-bottom: 1px solid #F8F8F8;
	padding: 10px;
}
.item-view {
	display: flex;
	justify-content: space-between;
	align-items: center;
}
.item-view2 {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-top: 10px;
}
.text1 {
	color: #333333;
	font-size: 14px;
}

.text2 {
	color: #333333;
	font-size: 12px;
}

.text3 {
	color: #A3A3A3;
	font-size: 12px;
}

.text4 {
	color: #0DC663;
	font-size: 15px;
}

.text5 {
	color: #A3A3A3;
	font-size: 15px;
}

.text6 {
	color: #8BC56C;
	font-size: 15px;
}

.all-finish {
		height: 50px;
		text-align: center;
		font-size: 14px;
		line-height: 50px;
	}

.empyt-view {
		display: flex;
		align-items: center;
		flex-direction: column;
		justify-content: center;
		height: 80vh;
	}
	.empty-img {
		width: 200px;
		height: 183px;
	}
	.empty-text {
		margin-top: 24px;
		color: #999999;
		font-size: 14px;
	}
</style>
