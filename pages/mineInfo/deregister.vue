<template>
	<view class="body">
		<u-radio-group v-model="radiovalue" placement="column" >
			<u-radio activeColor="#8BC56C"  :class="index == radiolist1.length - 1 ? 'dd2' : 'dd'" iconSize="13" labelSize="14" labelColor="#333333" v-for="(item, index) in radiolist1" :key="index"
				:label="item.name" :name="item.name" @change="radioChange">
			</u-radio>
		</u-radio-group>
		<view class="input-v">
			<textarea class="texta" :placeholder="$t('deregister.reP')" maxlength="100"></textarea>
			<view class="tip-v">{{$t('deregister.tip')}}</view>
		</view>
		
		<view class="next-btn" @click="nextClick">{{$t('deregister.next')}}</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				radiovalue: this.$t('deregister.reason3'),
				radiolist1: [
					{
						name: this.$t('deregister.reason3'),
						disabled: false
					}, {
						name: this.$t('deregister.reason4'),
						disabled: false
					}, {
						name: this.$t('deregister.reason5'),
					}
				],

			}
		},
		methods: {
			radioChange(n) {
			        console.log('radioChange', n);
			      },
				  
			nextClick() {
				uni.navigateTo({
					url:"/pages/mineInfo/deregisterPrivacy"
				})
			},
		}
	}
</script>

<style scoped>
	.body {
		background-color: #F8F8F8;
		min-height: calc(100vh - var(--window-top));
	}
	
	.dd {
		border-bottom: 1px solid #EFEFEF;
		height: 52px;
		padding-left: 15px ;
		padding-right: 15px;
		background-color: white;
	}
	
	.dd2 {
		height: 52px;
		padding-left: 15px ;
		padding-right: 15px;
		background-color: white;
	}
	.input-v {
		background-color: white;
		height: 140px;
		padding-left: 15px;
		padding-right: 15px;
		
	}
	
	.texta {
		padding: 10px;
		height: 70px;
		background-color: #F6F7F9;
		width: calc(100vw - 50px);
		font-size: 14px;
	}
	
	.tip-v {
		margin-top: 10px;
		width: 100%;
		text-align: right;
		color: #333333;
		font-size: 14px;
	}
	
	.next-btn {
		position: fixed;
		bottom: 46px;
		left: 10px;
		width: calc(100vw - 20px);
		height: 45px;
		text-align: center;
		color: white;
		font-size: 18px;
		line-height: 45px;
		background-color: #8BC56C;
		border-radius: 2px;
	}
</style>