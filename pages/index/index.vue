<template>
	<view class="content">
		<image class="logo" src="/static/logo.png"></image>
		<view class="text-area">
			<text class="title" @click="changeLanguage">{{title}}</text>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				title: this.$t('locale.title')
			}
		},
		onLoad() {

		},
		methods: {
			changeLanguage() {
				uni.showActionSheet({
					itemList: [
						// this.$t('public.en'),
						// this.$t('public.zh-Hans'),
						// this.$t('public.ko'),
						'English',
						'中文简体',
						'Korean',
						// '中文繁体'
					],
					success: (res) => {
						//#ifdef  H5
						this.$router.go(0); //刷新页面，不然validate.js不好国际化
						//#endif
						//#ifdef  APP-PLUS
						uni.navigateTo({
							url: '/pages/index/index' // 要刷新的页面路径
						});
						//#endif

						const language = [{
								text: '英文',
								code: 'en'
							},
							{
								text: '中文简体',
								code: 'zh-Hans'
							},
							{
								text: 'Korean',
								code: 'ko'
							},
							// {text:'中文繁体',code:'zh-Hant'},
						]
						// this.curLanguage = language[res.tapIndex].text;
						// this.$store.commit('changeLanguage', language[res.tapIndex].code);
						// uni.setStorage({
						// 	key: 'language',
						// 	data: language[res.tapIndex].code
						// })
						this.$i18n.locale = language[res.tapIndex].code
						uni.setLocale(language[res.tapIndex]
							.code) //切换语言环境必须在this.$i18n.locale之后，否则app端会有意想不到的bug
					},
					fail: function(res) {}
				});
			},
		}
	}
</script>

<style>
	.content {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	.logo {
		height: 200rpx;
		width: 200rpx;
		margin-top: 200rpx;
		margin-left: auto;
		margin-right: auto;
		margin-bottom: 50rpx;
	}

	.text-area {
		display: flex;
		justify-content: center;
	}

	.title {
		font-size: 36rpx;
		color: #8f8f94;
	}
</style>