<template>
	<view class="content">
		<view class="title">{{newsInfo.title}}</view>
		<rich-text :nodes="newsInfo.content" @itemclick="richTextOperate"> </rich-text>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				newsInfo: {}
			}
		},

		onLoad() {
			const eventChannel = this.getOpenerEventChannel();
			const __this = this;
			eventChannel.on('news', function(data) {
				console.log("data", data.item)
				data.item.content = __this.formatRichText(data.item.content)
				__this.newsInfo = data.item;
			})
		},

		onReady() {
			// const __this = this;
			// uni.setNavigationBarTitle({
			// 	title: __this.newsInfo.title
			// })
		},
		methods: {
			formatRichText(html) {
				if (!html) {
					return ""
				}
				// 去掉img标签里的style、width、height属性
				let newContent = html.replace(/<img[^>]*>/gi, function(match, capture) {
					match = match.replace(/style="[^"]+"/gi, '').replace(/style='[^']+'/gi, '');
					match = match.replace(/width="[^"]+"/gi, '').replace(/width='[^']+'/gi, '');
					match = match.replace(/height="[^"]+"/gi, '').replace(/height='[^']+'/gi, '');
					return match;
				});
				// 修改所有style里的width属性为max-width:100%
				newContent = newContent.replace(/style="[^"]+"/gi, function(match, capture) {
					match = match.replace(/width:[^;]+;/gi, 'max-width:100%;').replace(/width:[^;]+;/gi,
						'max-width:100%;');
					return match;
				});
				// 去掉<br/>标签
				newContent = newContent.replace(/<br[^>]*\/>/gi, '');
				// img标签添加style属性：max-width:100%;height:auto
				newContent = newContent.replace(/\<img/gi,
					'<img style="max-width:100%;height:auto;display:block;margin:0px auto;"');
				return newContent;
			},

			richTextOperate(event) {
				// 判断类型
				const eleType = event.target.node.name;
				switch (eleType) {
					case 'a':
						const href = event.target.node.attrs.href || '';
						if (!href) {
							return;
						}
						this.navigate(href);
						break;
					default:
						;
				}
				console.log('fuck', event)
			},
			/**
			 * 跳转
			 */
			navigate(href) { //事件：点击富文本里的链接


				// #ifdef APP-PLUS
				console.log('跳转')
				plus.runtime.openURL(href) //app中跳转外部链接
				// #endif

				// #ifdef H5
				
				window.open(href)
				//window.location = href; //H5或者用window.open吧
				//跳转外链只能h5，公众号可以实现，小程序不支持跳转外链
				// #endif

			},
		}
	}
</script>

<style scoped>
	.title {
		font-weight: bold;
		margin-bottom: 10px;
		font-size: 17px;
		padding: 10px;
	}

	.content {
		padding: 10px;
	}
</style>