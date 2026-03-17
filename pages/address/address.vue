<template>
    <view class="body">
        <view class="footer" @click="addAddressClick">
            <text>{{$t('address.title3')}}</text>
        </view>

        <view v-for="(item, index) in addressList " :key="index" class="address-content" @click="chooseAddress(item)">
            <view class="address-left-v">
				<view class="area-v">{{item.consigneeAddressPath}}</view>
				<view class="detail-v">{{item.detail}}</view>
				<view class="user-info-v">
					<view class="user-name">{{item.name}}</view>
					<view class="user-phone">{{item.mobile}}</view>
					<view class="default-label" v-if="item.isDefault == 1">{{$t('address.default')}}</view>
				</view>
				
			</view>
			<view class="edit-view" @click.stop="editAddressClick(item)">
				<image class="eidt-image" src="../../static/address-list-edit.png"></image>
			</view>
        </view>

        <view class="bottom-p">

        </view>
    </view>
</template>

<script>
import request from '@/common/request.js';

export default {
    data() {
        return {
            addressList: [],
            needAddress: "",
        }
    },
    onLoad(options) {
        this.needAddress = options.needAddress;
    },

    onShow() {
        this.fetchAddressList();
    },
	
    methods: {
		
		fetchAddressList() {
			request.addressList({}, "?pageSize=1000&pageNum=1", res => {
				if (res.data) {
					this.addressList = res.data
				}
			})
		},
		
		chooseAddress(item) {
			console.log("chooseAddress");
			if (this.needAddress) {
				const eventChannel = this.getOpenerEventChannel();
				eventChannel.emit('selectedAddress', item);
				uni.navigateBack()
			}
		},
		
		addAddressClick() {
			
			// #ifdef APP
			let token = getApp().globalData.token
				uni.navigateTo({
					url:'editAddressWeb?type=add&token=' + token,
				})
			// #endif
			
			// #ifdef H5
				uni.navigateTo({
					url:'eidtAddress?type=add'
				})
			// #endif
		},
		
		editAddressClick(item) {
			console.log("editAddressClick");
			
			// #ifdef APP
			let token = getApp().globalData.token;
			let addressJson = JSON.stringify(item);
			uni.navigateTo({
				url: 'editAddressWeb?type=edit&token=' + token + "&address=" + addressJson,
			})
			// #endif
			
			// #ifdef H5
			uni.navigateTo({
				url: 'eidtAddress?type=edit',
				success: function(res) {
					res.eventChannel.emit('addressInfo', {
						data: item
					})
				}
			})
			// #endif
			
		},
    },
}
</script>

<style scoped>
.body {
}

.footer {
    width: 80%;
	background-color: #8BC56C;
    color: #FFFFFF;
    border-radius: 8px;
    box-shadow: 0px 2px 3px #CCCCCC;
    text-align: center;
    line-height: 40px;
    position: fixed;
    font-size: 14px;
    bottom: 20px;
    left: 10%;
}
.bottom-p {
    height: 80px;
    background-color: white;
}

.address-content {
	display: flex;
	align-items: center;
	padding: 15px;
	justify-content: space-between;
	border-bottom: 1px solid #EFEFEF;
}
.address-left-v {
	
}

.edit-view {
	width: 30px;
	height: 70px;
	margin-left: 10px;
	display: flex;
	align-items: center;
	justify-content: right;
	flex-shrink: 0;
}

.eidt-image {
	width: 16px;
	height: 16px;
	
}

.area-v {
	
	color: #999999;
	font-size: 12px;
}

.detail-v {
	margin-top: 10px;
	color: #333333;
	font-size: 14px;
	font-weight: bold;
}

.user-info-v {
	margin-top: 10px;
	display: flex;
	align-items: center;
}

.user-name {
	color: #333333;
	font-size: 14px;
}

.user-phone {
	color: #333333;
	font-size: 12px;
	margin-left: 5px;
}

.default-label {
	color: #8BC56C;
	background-color: #8BC56C10;
	border: 1px solid #8BC56C;
	font-size: 11px;
	padding: 5px;
	border-radius: 2px;
	margin-left: 5px;
}
</style>

