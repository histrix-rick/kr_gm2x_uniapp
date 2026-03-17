<template>
	<view style="background-color: white;" class="body">
		<image src="../../static/logo192.png" class="logo"></image>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				
			}
		},
		
		onLoad() {
				setTimeout(function() {
					uni.reLaunch({
						url:"/pages/tabbars/home"
					})
				}, 1000);
		},
		methods: {
			
		}
	}
</script>

<style scoped>
.body {
	display: flex;
	align-items: center;
	width: 100vw;
	height: 100vh;
	justify-content: center;
}

.logo {
	width: 110px;
	height: 110px;
}
</style>
