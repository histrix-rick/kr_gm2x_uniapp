<template>
    <view class="body">
        <view v-for="(item, index) in detailData" :key="index" class="item-content">
            <view>
                <view>{{ item.desc }}</view>
                <view>{{ item.time }}</view>
            </view>
            <view>{{ item.amount }}</view>
        </view>
    </view>
</template>

<script>
import request from '@/common/request.js';
export default {
    data() {
        return {
            type: "",//1-余额
            detailData: [],
        }
    },
    onLoad(options) {
        this.type = options.type;
        this.fetchDetailInfo();
    },

    methods: {
        fetchDetailInfo() {
            let p = "?type=" + this.type
            request.walletDetail({}, p, res => {
                let data = res.data;
                data.forEach(element => {
                    element.time = this.timecampToStr(element.ctime * 1000)
                });
                this.detailData = data
            })
        },

        timecampToStr(timecamp) {
            if (
                timecamp == null ||
                timecamp == undefined ||
                timecamp === 0 ||
                timecamp === ""
            ) {
                return "";
            }

            let currentDate = new Date(timecamp);
            const y = currentDate.getFullYear();
            const m = currentDate.getMonth() + 1;
            const d = currentDate.getDate();
            let h = currentDate.getHours();
            let mi = currentDate.getMinutes();
            let s = currentDate.getSeconds();
            if (h < 10) {
                h = "0" + h;
            }
            if (mi < 10) {
                mi = "0" + mi;
            }
            if (s < 10) {
                s = "0" + s;
            }
            let str = y + "-" + m + "-" + d + "  " + h + ":" + mi + ":" + s;
            return str;
        },

    }
}
</script>

<style scoped>
.body {

    padding: 10px;

}

.item-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 80px;
    border-bottom: 1px solid #F8F8F8;
}
</style>

