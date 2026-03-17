<template>
	<view class="body">
			<rich-text :nodes="data.agDetails"></rich-text>
	</view>
</template>

<script>
	import request from '@/common/request.js';
	export default {
		data() {
			return {
				agkey:"",
				data: {},
			}
		},
		
		onLoad(options) {
			this.agkey = options.agkey
			this.fetchData()
		},
		
		methods: {
			fetchData() {
				request.agreement({}, "?agKey=" + this.agkey, res => {
					this.data = res.data;
					uni.setNavigationBarTitle({
						title:res.data.agName
					})
				})
			},
			
		}
	}
</script>

<style scoped>
.body {
	padding: 10px;
}
</style>
