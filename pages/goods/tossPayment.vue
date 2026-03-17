<template>
    <!-- 加载提示 - 居中显示，覆盖整个屏幕 -->
    <view v-if="loading" class="loading-overlay">
        <view class="loading-content">
            <!-- 使用uni-app内置的加载组件 -->
            <uni-load-more status="loading" :content-text="{ 'loading': 'loading...' }"></uni-load-more>
        </view>
    </view>
</template>

<script>
import { loadTossPayments } from "@tosspayments/tosspayments-sdk"
import request from '@/common/request.js';
export default {
    data() {
        return {
            orderSN: '',
            payType: 0,
            tossPayment: null,
            loading: true // 默认显示加载状态
        }
    },

    onLoad(options) {
        // 获取传递的订单数据
        if (options.orderSN) {
            this.orderSN = options.orderSN;
        } else {
            this.showErrorAndBack('unknown order');
            return;
        }

        // 获取支付方式
        if (options.payType) {
            this.payType = parseInt(options.payType);
        } else {
            // 默认TossPay卡支付
            this.payType = 5;
        }

        // 处理传递过来的token
        if (options.token) {
            // 直接将URL中的token设置到globalData中
            getApp().globalData.token = options.token;
            // 清空请求缓存，确保新token生效
            request.clearCache();
            // 同时存储到本地缓存，确保持久化
            uni.setStorageSync("token", options.token);
			uni.setStorageSync("clientId", "428a8310cd442757ae699df5d894f051");
            // 刷新用户信息
            request.userInfo({}, "", res => {
                getApp().globalData.userInfo = res.data;
                uni.setStorage({
                    key: "userInfo",
                    data: res.data
                },)
            })
        }

        // 初始化TossPayments SDK并自动执行支付
        this.initTossPayments();
    },

    methods: {
        // 初始化TossPayments SDK
        initTossPayments() {
            this.loading = true;
            //随机生成customerKey
            const customerKey = Math.random().toString(12).substring(2, 10);
            loadTossPayments('live_ck_ma60RZblrq7nRNZP6jWe3wzYWBn1')
                .then(tossPayments => {
                    const payment = tossPayments.payment({ customerKey });
                    this.tossPayment = payment;
                    // SDK初始化完成后立即执行支付
                    this.tossPay();
                })
                .catch(error => {
                    console.error('TossPay SDK加载失败:', error);
                    this.showErrorAndBack('payment failed');
                });
        },

        // 显示错误提示并返回
        showErrorAndBack(message) {
            this.loading = false;
            uni.showToast({
                title: message,
                icon: 'none',
                duration: 1500,
                complete: () => {
                    setTimeout(() => {
                        uni.navigateBack();
                    }, 1500);
                }
            });
        },

        // 执行支付
        tossPay() {
            const __this = this;
            // 调用request.easypayInfo方法获取支付信息
            let p = "?orderSn=" + this.orderSN + "&payType=" + this.payType;
            request.easypayInfo({}, p, function (res) {
                if (res.code === 200 && res.data) {
                    // 隐藏加载状态，显示支付UI
                    __this.loading = false;
                    // 必须使用tossPayment.requestPayment进行支付
                    __this.tossPayment.requestPayment(res.data);
                } else {
                    __this.showErrorAndBack(res.message || 'payment failed');
                }
            });
        }
    }
}
</script>

<style scoped>
.container {
    width: 100%;
    height: 100vh;
    background-color: #ffffff;
}

/* 加载覆盖层 */
.loading-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: #ffffff;
    z-index: 9999;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}

.loading-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

.loading-text {
    margin-top: 20px;
    font-size: 16px;
    color: #666666;
}

/* 内容区域 */
.content {
    width: 100%;
    height: 100%;
}

.payment-container {
    width: 100%;
    min-height: 100vh;
    background-color: white;
    padding: 20px;
    box-sizing: border-box;
}
</style>