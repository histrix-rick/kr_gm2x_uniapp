<template>
    <view class="body">
        <view class="withd-money-text">{{$t('withdrawHistoryDetail.money')}}</view>
        <view class="withd-money">{{detailInfo.applyMoney}}{{$t('mine.yuan')}}</view>
        <view class="with-head-tip">{{$t('withdrawHistoryDetail.tips')}}</view>
        <view class="with-head-tip2">{{$t('withdrawHistoryDetail.tips2')}}</view>
        <view class="line"></view>
        <view class="with-head-text">{{$t('withdrawHistoryDetail.statue')}}</view>
        <view class="section-one"> 
            <image src="../../static/withdraw-pass.png" class="icon-image"/>
            <view class="section-one-title">{{$t('withdrawHistoryDetail.step1')}}</view>
        </view>
        <view class="section-two">
            <view class="line2"></view>
            <view class="section-two-title">{{detailInfo.createTime}}</view>
        </view>
        <view class="section-three"> 
            <image src="../../static/withdraw-pass.png" class="icon-image"/>
            <view class="section-one-title">{{$t('withdrawHistoryDetail.step2')}}</view>
        </view>
        <view class="section-two">
            <view class="line2"></view>
            <!-- <view class="section-two-title">2022-3-2 19:33</view> -->
        </view>
        <view class="section-three" v-if="detailInfo.applyStatus == 2"> 
            <image src="../../static/withdraw-pass.png" class="icon-image"/>
            <view class="section-one-title">{{$t('withdrawHistoryDetail.step3')}}</view>
        </view>
        <view class="section-three" v-else-if="detailInfo.applyStatus == 3"> 
            <image src="../../static/withdraw-reject.png" class="icon-image"/>
            <view class="section-one-title22">{{$t('withdrawHistoryDetail.result1')}}</view>
        </view>
       <!-- <view class="section-three" v-else-if="detailInfo.applyStatus == 4"> 
            <image src="../../static/withdraw-pass.png" class="icon-image"/>
            <view class="section-one-title">{{$t('withdrawHistoryDetail.result2')}}</view>
        </view> -->
        <view class="section-three" v-else-if="detailInfo.applyStatus == 1"> 
            <image src="../../static/withdraw-wait.png" class="icon-image"/>
            <view class="section-one-title33">{{$t('withdrawHistoryDetail.result2')}}</view>
        </view>
        <view class="section-two" v-if="detailInfo.applyStatus != 1">
            <view></view>
            <view class="section-three-title">{{detailInfo.updateTime}}</view>
        </view>
       

        <view class="line"></view>
        <view class="bank-v">
            <view class="bank-text">{{$t('withdrawHistoryDetail.way')}}</view>
            <image src="../../static/bank_card.png" class="bank-image"></image>
            <view class="bank-text2">{{detailInfo.bankName}}</view>
            <view class="bank-text2">{{detailInfo.bankCardId}}</view>
        </view>
    </view>
</template>

<script>
import request from '@/common/request.js';

export default {
    data() {
        return {
            detailInfo: {},
        }
    },
    onLoad(options) {
      const eventChannel = this.getOpenerEventChannel();
      const __this = this;
      eventChannel.on('historyInfo', function (data) {
		  
          __this.detailInfo = data.data;
      })
    },

    methods: {
        
    }
}
</script>

<style scoped>
.body {
    padding: 15px;
}

.withd-money-text {
    color: #222222;
    font-size: 18px;
    text-align: center;
    margin-top: 20px;
}

.withd-money {
    font-weight: 500;
    font-size: 30px;
    color: #222222;
    text-align: center;
    margin-top: 15px;
}

.with-head-tip {
    color: #999999;
    font-size: 14px;
    text-align: center;
    margin-top: 15px;
}

.with-head-tip2 {
    color: #999999;
    font-size: 14px;
    text-align: center;
}

.line {
    height: 1px;
    background-color: #EEEEEE;
    margin-top: 35px;
}

.with-head-text {
    color: #999999;
    font-size: 14px;
    margin-top: 15px;
}

.section-one {
    display: flex;
    margin-top: 20px;
    align-items: center;
}

.icon-image {
    width: 20px;
    height: 20px;
}

.section-one-title {
    margin-left: 10px;
    color: #222222;
    font: 16px;
}
.section-two {
    display: flex;
}

.line2 {
    width: 2px;
    background-color: #E0E0E0;
    height: 100px;
    margin-left: 9px;
}

.section-two-title {
    margin-left: 19px;
    color: #999999;
    font: 14px;
}

.section-three {
    display: flex;
    align-items: center;
}

.section-three-title {
    margin-left: 30px;
    color: #999999;
    font: 14px;
}

.section-one-title22 {
    margin-left: 10px;
    color: #E51513;
    font: 16px;
}

.section-one-title33 {
    margin-left: 10px;
    color: #BAB9BA;
    font: 16px;
}

.bank-v {
    margin-top: 15px;
    align-items: center;
    display: flex;
    justify-content: space-evenly;
}
.bank-image {
    width: 22px;
    height: 22px;
    margin-left: 13px;
}
.bank-text {
    color: #BAB9BA;
    font-size: 15px;
    font-weight: 500;
}

.bank-text2 {
    color: #333333;
    font-size: 14px;
}

</style>
