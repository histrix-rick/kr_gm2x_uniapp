<template>
    <view class="body">
		<block v-for="(item, index) in bankCards" :key="index">
			<view class="bank-card-v2" v-if="item.id">
			    <view class="left-v">
			        <image src="../../static/bank_card.png" class="bank-image"></image>
			        <view class="bank-name">{{ item.bankName }}</view>
			    </view>
			    <view class="right-v">
			        <view class="bank-num">{{ item.bankCardId }}</view>
			        <image src="../../static/delet-icon.png" class="delete-icon" @click="deleteBankCard(item)"></image>
			    </view>
			</view>
		</block>
      
        <view class="tips-v">{{$t('bankCard.addNewCardTitle')}}</view>
		<view class="input-v">
		    <input class="input" :placeholder="$t('bankCard.nameP')" type="text" v-model="name" />
		</view>
        <view class="input-v">
            <input class="input" :placeholder="$t('bankCard.bankNameP')" type="text" v-model="bankName" />
        </view>
       
        <view class="input-v">
            <input class="input" :placeholder="$t('bankCard.cardP')" type="number" v-model="bankNumber" />
        </view>
     <!--   <view class="input-v">
            <input class="input" :placeholder="$t('bankCard.phoneP')" type="number" v-model="phone" />
        </view> -->
		
		<view class="login-out-btn" @click="confirmClick">{{$t('bankCard.confirm')}}</view>
    </view>
</template>

<script>
import request from '@/common/request.js';

export default {
    data() {
        return {
            bankName: '',
            name: '',
            bankNumber: '',
            phone: '',
			bankCards: [],
        }
    },
    onLoad(options) {
        this.fetchInfo();

    },

    methods: {

        saveClick() {
            // const p = "?bankName=" + this.bankName + "&bankCardOwner=" + this.name + "&bankCardId=" + this.bankNumber + "&bankPhone=" + this.phone;
            const __this = this;
			let p = {bankName: this.bankName, bankCardOwner: this.name, bankCardId: this.bankNumber}
            request.editBankCard(p, "", res => {
                uni.showToast({ title: this.$t('bankCard.success') })
                __this.fetchInfo();
                __this.bankName = "";
                __this.name = "";
                __this.bankNumber = "";
            })
        },
        fetchInfo() {
            request.bankCardInfo({},"", res => {
				if (res.data.length > 0 ) {
					this.bankCards = res.data;
				}else {
					this.bankCards = []
				}
            }, fail => {

            })
        },

        deleteBankCard(item) {
            const __this = this;
		
            uni.showModal({
                title: this.$t('bankCard.tip1'),
                content: this.$t('bankCard.tip2'),
                confirmColor: '#8BC56C',
				confirmText: this.$t('backcard.confirm222'),
                success: function (res) {
                    if (res.confirm) {
                        request.deteteBankCard({}, "?id=" + item.id,res => {
                            __this.fetchInfo();
                        })
                    } else if (res.cancel) {

                    }
                }
            });

        },

        confirmClick() {
			if (!this.bankName || !this.name || !this.bankNumber) {
			    uni.showToast({ title: this.$t('bankCard.tip3'), icon: 'none' });
			    return;
			}
			this.saveClick();

        },
    },
}
</script>

<style scoped>
.body {
    padding: 10px;
}

.bank-card-v2 {
    height: 52px;
    display: flex;
    margin-left: 15px;
    margin-top: 10px;
    margin-right: 15px;
    align-items: center;
    justify-content: space-between;
    box-shadow: 0px 0px 10px 0px rgba(0, 0, 0, 0.06);
}

.left-v {
    display: flex;
    align-items: center;
	flex-shrink: 0;
}

.right-v {
    flex-grow: 1;
    display: flex;
    align-items: center;
    margin-right: 15px;
    justify-content: space-around;
}

.bank-image {
    width: 22px;
    height: 22px;
    margin-left: 13px;
}

.delete-icon {
    width: 19px;
    height: 19px;
}

.bank-name {
    font-size: 15px;
    color: #333333;
    margin-left: 13px;
}

.bank-num {
    font-size: 14px;
    color: #333333;
    margin-left: 15px;
}

.tips-v {
    margin-top: 20px;
    margin-left: 15px;
    color: #333333;
    font-size: 15px;
}

.input-v {
    margin-top: 10px;
    height: 50px;
    border-radius: 4px;
    width: calc(100vw - 50px);
    margin-left: 15px;
    background-color: #F8F8F8;
}

.input {
    height: 50px;
    margin-left: 10px;
}


.login-out-btn {
		background-color: #8BC56C;
		color: white;
		font-size: 16px;
		text-align: center;
		line-height: 45px;
		width: 100%;
		height: 45px;
		border-radius: 8px;
		color: white;
		font-size: 18px;
		margin-top: 40px;
	}
</style>
