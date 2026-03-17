<template>
	<view class="body">
		<block v-for="(item, index) in storeList" :key="index">
			<view class="item-v">
				<view class="section-one">
					<view class="store-name">{{item.workroomName}}</view>
					<view class="distance-v">
						<view class="text1" v-if="item.nearly">{{$t('store.nearly')}}</view>
						<view class="text2" v-if="item.distance">{{$t('store.distance')}}<text class="text3">{{item.distance}}</text>{{$t('store.mi')}}</view>
					</view>
				</view>
				<view class="phone-v" @click="callPhone(item.phone)">
					<image src="../../static/phone_icon.png" class="phone-image"></image>
					<view class="phone-text">{{item.phone}}</view>
				</view>

				<view class="address-v">
					<view class="address-left">
						<image src="../../static/address_icon.png" class="address-image"></image>
						<view class="address-text">{{item.address}}</view>
					</view>
					<!-- #ifdef APP-PLUS -->
					<view class="navigation-btn" v-if=" type == 1" @click="navigationClick(item)">{{$t('store.navi')}}</view>
					<!-- #endif -->
					<view class="navigation-btn" v-if="type == 2" @click="chooseClick(item)">{{$t('store.chosse')}}</view>
				</view>
			</view>


			<!-- <view @click="openGoogleNavi">导航</view> -->
		</block>
	</view>
</template>

<script>
	import request from '@/common/request.js';
	export default {
		data() {
			return {
				storeList: [],
				// 目标纬度
				latitude: '',
				// 目标经度
				longitude: '',
				// 目标地址名称
				name: '',
				// 我自己的位置经纬度（百度地图需要传入自己的经纬度进行导航）
				selfLocation: {
					latitude: '',
					longitude: ''
				},
				type:1,
				getLocationSuccess: false,
				id: "",
			}
		},

		onLoad(option) {
			// this.fetchData()
			this.getLocation()
			if (option.type) {
				this.type = option.type
			}
			
			if (option.id) {
				this.id = option.id;
			}
		},

		methods: {

			getLocation() {
				const __this = this;
				uni.getLocation({
					type: 'wgs84', // 返回可以用于uni.openLocation的经纬度，默认为wgs84的gps坐标  gcj02
					success: (res) => {
						console.log('当前位置的经度：' + res.longitude);
						console.log('当前位置的纬度：' + res.latitude);
						// __this.lat = res.latitude;
						// __this.lon = res.longitude;
						__this.selfLocation = {
							latitude: res.latitude,
							longitude: res.longitude,
						}
						__this.getLocationSuccess = true;
						__this.fetchData(res.longitude, res.latitude)
					},
					fail: (err) => {
						console.error('获取位置失败：', err);
						uni.showToast({
							title: this.$t('promotion.locationFail'),
							icon: 'none'
						})
						
						__this.getLocationSuccess = true;
						__this.fetchData()
						// __this.fetchData('112.896739', '28.286362')
						// __this.lat = '28.286362';
						// __this.lon = '112.896739';
					}
				});
				
				setTimeout(function() {
					if (!__this.getLocationSuccess) {
						__this.fetchData()
					}
				}, 2000);
			},

			fetchData(lon, lat) {
				let p = ""
				if (lon && lat) {
					p = "?longitude=" + lon + "&latitude=" +lat;
				}
				if (this.type == 1 && this.id) {
					p = p + "&activityId=" + this.id;
				}
				request.officeList({}, p, res => {
					if (res.data && res.data.length > 0) {
						let index = 0
						let distance = 999999999
						res.data.forEach((item, ind) => {
							if (item.distance && item.distance < distance) {
								distance = item.distance;
								index = ind;
							}
						})
						this.storeList = res.data;
						if (distance != 999999999) {
							this.storeList[index].nearly = true;
						}
						
					}else {
						this.storeList = [];
					}
					
				})
			},

			navigationClick(item) {
				if (!this.selfLocation.latitude) {
					uni.showToast({
						title:this.$t('store.noSelfLocationTip'),
						icon:'none'
					})
					return;
				}
				
				const _this = this;
				this.latitude = item.latitude;
				this.longitude = item.longitude;
				this.name = item.workroomName;
				// #ifdef APP-PLUS
				// 判断系统安装的地图应用有哪些, 并生成菜单按钮
				let _mapName = [{
						title: '高德地图',
						name: 'amap',
						androidName: 'com.autonavi.minimap',
						iosName: 'iosamap://'
					},
					{
						title: '百度地图',
						name: 'baidumap',
						androidName: 'com.baidu.BaiduMap',
						iosName: 'baidumap://'
					},
					{
						title: '腾讯地图',
						name: 'qqmap',
						androidName: 'com.tencent.map',
						iosName: 'qqmap://'
					},
					
				]
				// 根据真机有的地图软件 生成的 操作菜单
				let buttons = []
				let platform = uni.getSystemInfoSync().platform
				platform === 'android' && _mapName.forEach(item => {
					if (plus.runtime.isApplicationExist({
							pname: item.androidName
						})) {
						buttons.push(item)
					}
				})
				platform === 'ios' && _mapName.forEach(item => {
					console.log(item.iosName)
					if (plus.runtime.isApplicationExist({
							action: item.iosName
						})) {
						buttons.push(item)
					}
				})
				let i = {
						title: 'GoogleMap',
						name: 'googlemap',
						androidName: '',
						iosName: ''
					}
				buttons.push(i)
				if (buttons.length) {
					plus.nativeUI.actionSheet({ //选择菜单
						title: _this.$t('store.chooseMap'),
						cancel: _this.$t('store.cancel'),
						buttons: buttons
					}, function(e) {
						console.log(e)
						let _map = buttons[e.index - 1]
						_this.openURL(_map, platform)
					})
				} else {
					uni.showToast({
						title: _this.$t('store.tip1'),
						icon: 'none'
					})
				}

				//#endif
			},

			// 打开第三方程序实际应用
			openURL(map, platform) {
				// console.log(map.name)
			
				if (map.name == "googlemap") {
					console.log("12232")
					this.openGoogleNavi();
					return;
				}
				let _defaultUrl = {
					android: {
						"amap": `amapuri://route/plan/?sid=&did=&dlat=${this.latitude}&dlon=${this.longitude}&dname=${this.name}&dev=0&t=0`,
						'qqmap': `qqmap://map/routeplan?type=drive&to=${this.name}&tocoord=${this.latitude},${this.longitude}&referer=fuxishan_uni_client`,
						'baidumap': `baidumap://map/direction?origin=${this.selfLocation.latitude},${this.selfLocation.longitude}&destination=name:${this.name}|latlng:${this.latitude},${this.longitude}&coord_type=wgs84&mode=driving&src=andr.baidu.openAPIdemo"`
					},
					ios: {
						"amap": `iosamap://path?sourceApplication=fuxishan_uni_client&dlat=${this.latitude}&dlon=${this.longitude}&dname=${this.name}&dev=0&t=0`,
						'qqmap': `qqmap://map/routeplan?type=drive&to=${this.name}&tocoord=${this.latitude},${this.longitude}&referer=fuxishan_uni_client`,
						'baidumap': `baidumap://map/direction?origin=${this.selfLocation.latitude},${this.selfLocation.longitude}&destination=name:${this.name}|latlng:${this.latitude},${this.longitude}&mode=driving&src=ios.baidu.openAPIdemo`
					}
				}
				let newurl = encodeURI(_defaultUrl[platform][map.name]);
				console.log(newurl)
				plus.runtime.openURL(newurl, function(res) {
					console.log(res)
					uni.showModal({
						content: res.message
					})
				}, map.androidName ? map.androidName : '');
			},

			openGoogleNavi() {
				// const url = `geo:0,0?q=28.2222,112.4455 (橘子洲)`
				// const _this = this;
				// const url = `geo:0,0?q=${this.latitude},${this.longitude} (${this.name})`
				// console.log(url)
				// plus.runtime.openURL(url, function(e) {
				// 	console.log(e);
				// 	plus.nativeUI.alert(_this.$t('store.tip1'));
				// });
				// let s = '28.2222,112.4455 (橘子洲)'
				let s = `${this.latitude},${this.longitude} (${this.name})`
				this.navGoogleMap(s)
			},
			
			navGoogleMap(latLng) {
				let that = this
				// 应用地址
				let url = ''
				// android 包名
				let pname = ''
				// ios id
				let appid = ''
				if (plus.os.name == 'Android') {
					url = 'google.navigation:q=' + latLng
					pname = 'com.android.vending'
					plus.runtime.openURL(url, function() {
						plus.nativeUI.alert(_this.$t('store.tip1'));
					});
					
					
				} else {
					url = 'comgooglemaps://?saddr=&daddr=' + latLng
					appid = 585027354
					plus.runtime.launchApplication({ action: url }, function(err) {
						plus.nativeUI.alert(_this.$t('store.tip1'));
					});
					
					
				}
			},
	
			
			
			 callPhone(phoneNumber) {
			    uni.makePhoneCall({
			      phoneNumber: phoneNumber, // 电话号码
			      success: function () {
			        console.log('拨号成功');
			      },
			      fail: function () {
			        console.log('拨号失败');
			      }
			    });
			  },
			  
			  chooseClick(item) {
				  const eventChannel = this.getOpenerEventChannel();
				  eventChannel.emit('acceptOfficeInfo', item);
				  uni.navigateBack() 
			  },

		}
	}
</script>

<style scoped>
	.body {
		background-color: #f6f7f9;
		min-height: calc(100vh - var(--window-top));
	}

	.item-v {
		padding: 15px;
		background-color: white;
		border-bottom: 0.5px solid #f6f7f9;
	}


	.section-one {
		display: flex;
		align-items: center;
		justify-content: space-between;

	}

	.store-name {
		font-size: 16px;
		font-weight: 500;
		color: #000000;
	}

	.distance-v {
		display: flex;
		align-items: center;
	}

	.text1 {
		background-color: #F70C11;
		font-size: 11px;
		text-align: center;
		padding: 3px;
		color: white;
	}

	.text2 {
		margin-left: 8px;
		color: #000000;
		font-size: 12px;
	}

	.text3 {
		color: #8BC56C;
		font-size: 12px;
	}

	.phone-v {
		display: flex;
		align-items: center;
		margin-top: 15px;
	}

	.phone-image {
		width: 16px;
		height: 16px;
	}

	.phone-text {
		color: #346AFF;
		font-size: 14px;
		margin-left: 8px;
	}

	.address-v {
		display: flex;
		align-items: center;
		margin-top: 15px;
		justify-content: space-between;
	}

	.address-left {
		display: flex;
		align-items: center;
	}

	.address-image {
		flex-shrink: 0;
		width: 16px;
		height: 16px;
	}

	.address-text {
		font-size: 14px;
		color: #8BC56C;
		margin-left: 8px;
	}

	.navigation-btn {
		flex-shrink: 0;
		width: 60px;
		height: 24px;
		border-radius: 2px;
		background-color: #346AFF;
		font-size: 14px;
		color: white;
		text-align: center;
		line-height: 24px;
	}
</style>