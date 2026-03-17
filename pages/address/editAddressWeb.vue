<template>
	<view>
		<web-view :src="src" @message="backMessage"></web-view>
	</view>
</template>

<script>
	import ENV_CONFIG from '@/common/env.js';
	export default {
		data() {
			return {
				src: "",
			}
		},
		
		onLoad(option) {
			let lan = getApp().globalData.language
			console.log(option.address)
			this.src = ENV_CONFIG.hostUrl + "/#/pages/address/editAddressWebview?type=" + option.type + "&token=" + option.token + "&address=" + option.address
			+ "&forApp=1" + "&lan=" + lan;
			
			
		},
		
		onReady() {
			
		},
		
		methods: {
			backMessage(e) {
				console.log("backmessage",e)
				let action = e.detail.data[0].action;
				if (action == "goBack") {
					let d = e.detail.data[0].params;
					let b = parseInt(d);
					console.log(b)
					// history.back()
					uni.navigateBack({
						delta: b,
					})
				}
				
			},
		}
	}
</script>

<style>

</style>
