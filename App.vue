<script>
	import * as appPlusMessageHandler from "@/common/toAppMessage.js";
	export default {

		globalData: {
			token: "",
			userInfo: {},
			clientId: "428a8310cd442757ae699df5d894f051",
			language: "",
			appRegisterMap: undefined,
		},

		onLaunch: function() {
			console.log('App Launch')
			// #ifdef APP-PLUS
			// 注册事件
			plus.globalEvent.addEventListener("plusMessage", this.plusMessageHandler);

			setTimeout(() => {
				plus.navigator.closeSplashscreen();
			}, 2000);

			// #endif
			try {
				this.globalData.token = uni.getStorageSync("token")
				this.globalData.clientId = uni.getStorageSync("clientId")
				let lan = uni.getStorageSync("language")
				this.globalData.language = lan

				let userInfo = uni.getStorageSync("userInfo")
				if (userInfo) {
					this.globalData.userInfo = userInfo
				}

			} catch {

			};


			// #ifdef H5
			// var script = document.createElement('script');
			// script.src = "https://js.tosspayments.com/v2/standard";
			// document.body.appendChild(script);



			// var script = document.createElement('script');
			// script.src = "https://t1.daumcdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js";
			// document.body.appendChild(script);
			// #endif


		},
		onShow: function() {
			console.log("uniapponShow");
			// #ifdef APP
			var args = plus.runtime.arguments;
			if (args) {
				console.log("uniapp", args);
				// 处理args参数，如直达到某新页面等
			}
			// #endif

		},
		onHide: function() {

		},

		methods: {
			registerAppPlusMap() {
				if (this.appRegisterMap) {
					return this.appRegisterMap;
				}
				let map = new Map();
				Object.keys(appPlusMessageHandler).forEach((item) => {
					map.set(item, appPlusMessageHandler[item]);
				});
				this.appRegisterMap = map;
				return map;
			},

			/**
			 * 用 action 获取的函数名
			 * 通过 map 获取到函数，调用执行
			 */
			plusMessageHandler(msg) {
				let map = this.registerAppPlusMap();
				if (msg.data.args.data.arg?.action) {
					let handler = map.get(msg.data.args.data.arg?.action);
					let params = msg.data.args.data.arg?.params;
					handler && handler(params);
				}
			},
		},

	}
</script>




<style lang="scss">
	/*每个页面公共css */
	@import "@/uni_modules/uview-ui/index.scss";
</style>