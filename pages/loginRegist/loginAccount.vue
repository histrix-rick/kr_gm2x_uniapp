<template>
    <view class="body">
        <image src="../../static/logo192.png" class="login-logo"></image>
        <view class="main-v" >
            <view v-for="(item, index) in accountList" :key="index"
                :class="seletedIndex == index ? 'item-v item-v-selected' : 'item-v'" @click="selectItem(index)">
                <view class="item-account-v">
                    <image class="image" mode="aspectFill"></image>
                    <view class="account-name">{{ item.account }}</view>
                </view>
                <view :class="seletedIndex == index ? 'login-btn login-btn-seleted ' : 'login-btn'"
                    @click.stop="login(item.account)">{{$t('login.login')}}
                </view>
            </view>
        </view>

    </view>
</template>

<script>
import request from '@/common/request.js';
export default {
    data() {
        return {
            accountList: [],
            seletedIndex: -1,
            chooseLoginAccount: true,
        }
    },
    onLoad(options) {
       
        const eventChannel = this.getOpenerEventChannel();
        const __this = this;
        eventChannel.on('acceptDataFromOpenerPage', function (data) {
            __this.accountList = data.data;
        })
        
    },

    methods: {

        selectItem(index) {
            this.seletedIndex = index;
        },

        login(id) {
            const p = "?account=" + id + "&clientId=" + getApp().globalData.clientId
            request.chooseLoginAccount({}, p, res => {
				getApp().globalData.token = res.data.access_token;
				getApp().globalData.clientId = res.data.client_id
				try {
					uni.setStorageSync('token', res.data.access_token)
					uni.setStorageSync('clientId', res.data.client_id)
				
				} catch (e) {
				
				}
				
				request.userInfo({}, "", res => {
					getApp().globalData.userInfo = res.data;
					uni.setStorage({
						key:"userInfo",
						data:res.data,
						success: function () {
							uni.reLaunch({
								url: '/pages/tabbars/home?fromLogin=1'
							})
						}
					},)
				})
				
            })
        },


    }
}
</script>

<style scoped>
.body {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-left: 13px;
    padding-right: 13px;
}

.login-logo {
		width: 90px;
		height: 90px;
		margin-top: 10px;
	}

.main-v {
    margin-top: 40px;
    width: 100%;
}

.item-v {
    height: 75px;
    border-radius: 8px;
    background-color: #F9F9F9;
    margin-top: 15px;
    display: flex;
    align-items: center;
    padding-left: 20px;
    padding-right: 20px;
    justify-content: space-between;
}

.item-v-selected {
    /* background-color: rgba(229, 21, 19, 0.05); */
	background-color: #8BC56C10;
}


.login-btn {
    width: 52px;
    height: 36px;
    border-radius: 6px;
	background-color: #F9F9F9;
    color: #8BC56C;
	border: 1px solid #8BC56C;
    font-size: 16px;
    line-height: 36px;
    text-align: center;
}

.change-pwd-btn {
    width: 80px;
    height: 36px;
    border-radius: 6px;
    background-color: rgba(229, 21, 19, 0.05);
    color: #8BC56C;
    font-size: 16px;
    line-height: 36px;
    text-align: center;
}

.login-btn-seleted {
    border: 1px solid #8BC56C;
	background-color: #8BC56C;
	color: white;
}


.item-account-v {
    display: flex;
    align-items: center;
}

.image {
    width: 44px;
    height: 44px;
    border-radius: 4px;
}

.account-name {
    color: #3D3D3D;
    font-size: 18px;
    font-weight: 500;
    margin-left: 10px;
}
</style>
