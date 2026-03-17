<template>
	<view class="" @click="hiddenClick">
		<view class="header-info-v">
			<view class="header-info-v-left">
				<image class="head-img" mode="aspectFill"
					:src="userInfo.headUrl ? userInfo.headUrl : '../../static/pic_p.png'"></image>
				<view class="head-right-v">
					<view class="name-v">
						<view class="name-text" v-if="userInfo.nickname">{{userInfo.nickname}}</view>
						<view class="name-text" v-else>{{userInfo.account}}</view>
					</view>
					<view class="regist-text">{{$t('tree.title')}}</view>
				</view>
			</view>
			<image src="../../static/reload.png" class="reload-image" @click.stop="reloadClick"></image>
			<!-- <view @click.stop="reloadClick" class="header-info-v-right">reload</view> -->
		</view>
		<view class="tree-level-view" @click="showPicker">
			<view class="level-title">{{$t('tree.memberTree')}}</view>
			<view class="tree-level-right-v">
				<view class="level-value">{{treeDeep}}</view>
				<image src="../../static/arrow-right.png" style="width: 16px; height: 16px;"></image>
			</view>
		</view>

		<view class="tree-view" @click.stop="stopEvent">
			<l-echart ref="chart"></l-echart>
		</view>

		<u-picker :show="show" :columns="columns" @confirm="confirm" :cancelText="$t('store.cancel')"
			:confirmText="$t('login.confirm')" @cancel="cancel"></u-picker>
	</view>
</template>

<script>
	import request from '@/common/request.js';
	// import * as echarts from '@/uni_modules/lime-echart/static/echarts.min'
	import * as echarts from '@/common/echarts.min'

	export default {
		data() {
			return {
				userInfo: getApp().globalData.userInfo,
				treeDeep: 5,
				data1: {},
				show: false,
				columns: [
					["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"]
				],
				treeOptions: {
					series: [{
						type: 'tree',
						expandAndCollapse: false,
						initialTreeDepth: -1,
						name: 'userTree',
						orient: 'vertical',
						left: '2%',
						right: '2%',
						top: '5%',
						bottom: '5%',
						symbolSize: 7,
						symbol: 'circle',
						// symbol:"none",
						// animation:false,
						roam: true,
						scaleLimit: {
							min: 1,
							max: 4,
						},

						label: {
							position: 'bottom',
							verticalAlign: 'middle',
							align: 'center',
							fontSize: 6,
							// width:10,
							// height:30,
							// color:'#fff',
							// backgroundColor:"#123234",
							// formatter: [
							//         '{a|A}',
							//         '{b|B}{x|X}'
							// ].join('\n'),

							// rich: {
							//         a: {
							//             color: 'red',
							//             lineHeight: 10
							//         },
							//         b: {
							//             backgroundColor: "#ff0000",
							//             height: 40
							//         },
							//         x: {
							//             fontSize: 18,
							//             fontFamily: 'Microsoft YaHei',
							//             borderColor: '#449933',
							//             borderRadius: 4
							//         },

							//     }
						},


					}]
				},
			}
		},


		onLoad() {
			this.fetchTreeInfo()
		},

		methods: {
			fetchTreeInfo() {
				request.userTreeInfo({}, "?downNum=" + this.treeDeep, res => {
					this.data1 = res.data;
					this.initEchart()
				})
			},

			showPicker() {
				this.show = true;
			},

			confirm(e) {
				console.log(e);
				this.show = false;
				this.treeDeep = e.value[0]
				this.fetchTreeInfo()
			},

			cancel() {
				this.show = false;
			},

			async initEchart() {
				const __this = this;
				this.treeOptions.series[0].data = [this.data1];
				this.$refs.chart.init(echarts, chart => {

					chart.setOption(__this.treeOptions);
					chart.on('click', function(param) {
						__this.showUserInfoWithName(param.data.account)
					});
				});
			},

			showUserInfoWithName(account) {
				if (!account) {
					return;
				}
				let jsonData = JSON.stringify(this.data1);
				let data = JSON.parse(jsonData);
				let jsonOptions = JSON.stringify(this.treeOptions);
				let options = JSON.parse(jsonOptions);
				// let options = Object.assign({}, this.treeOptions);
				// let data = Object.assign({}, this.data1);
				let arrayData = [data];
				this.findSelectNode(account, arrayData);
				options.series[0].data = arrayData;
				this.updateEchart(options);

			},

			findSelectNode(account, children) {
				for (let i = 0; i < children.length; i++) {
					let ele = children[i];
					if (ele.account == account) {
						let nickeName = "";
						if (ele.nickname) {
							nickeName = ele.nickname;
						}
						ele.name =  "ID：" + ele.account + "\n" + this.$t('tree.memberName') + nickeName + "\n" + this.$t('tree.memberLevel') + ele.membershipLevel + "\n" + this.$t('tree.memberSale') +
							ele.performance;
						ele.label = {
							position: 'center',
							verticalAlign: 'middle',
							align: 'center',
							color: '#00ff00',
							backgroundColor: "#123456",
							width: 200,
							height: 60,
							fontSize: 11,
						};
						break;
					} else {
						if (ele.children) {
							this.findSelectNode(account, ele.children);
						}
					}
				}
			},

			async updateEchart(options) {
				this.$refs.chart.setOption(options);
			},

			hiddenClick(e) {
				console.log("hidden");
				this.treeOptions.series[0].data = [this.data1];
				this.updateEchart(this.treeOptions)

			},

			stopEvent() {

			},

			reloadClick() {
				console.log("reloadClick")
				this.initEchart()
			},

		},
	}
</script>



<style>
	.header-info-v {
		height: 76px;
		display: flex;
		align-items: center;
		background-color: #8BC56C;
		justify-content: space-between;
	}

	.header-info-v-left {
		display: flex;
		align-items: center;
		background-color: #8BC56C;
	}

	.header-info-v-right {
		color: white;
		font-size: 16px;
		font-weight: 500;
		margin-right: 15px;
	}
	
	.reload-image {
		width: 30px;
		height: 30px;
		margin-right: 15px;
	}

	.head-img {
		background-color: white;
		margin-left: 15px;
		width: 52px;
		height: 52px;
		border-radius: 26px;

	}

	.head-right-v {
		margin-left: 12px;
	}

	.name-v {
		display: flex;
		align-items: center;
	}

	.name-text {
		color: #FFF;
		font-size: 16px;
		font-weight: 500;
	}

	.regist-text {
		color: #FFFFFF;
		font-size: 12px;
		margin-top: 11px;
	}

	.tree-level-view {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding-left: 15px;
		padding-right: 15px;
		background-color: white;
		height: 56px;
	}

	.tree-level-right-v {
		display: flex;
		align-items: center;
	}

	.level-title {
		color: #333333;
		font-size: 15px;
	}

	.level-value {
		color: #333333;
		font-size: 16px;
		margin-right: 4px;
	}

	.tree-view {
		height: calc(100vh - 132px - var(--window-top));
		background-color: #F7F7F7;
	}
</style>