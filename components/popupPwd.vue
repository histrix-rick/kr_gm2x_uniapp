<template>
	<u-popup :show="openPopup" mode="center" closeable @close="close"  :closeOnClickOverlay="false">
		<view class="payment">
		<div class="payment-title">{{$t('payKind.passwordP')}}</div>
		<u-code-input v-model="password" :maxlength="6" @finish="finish" :dot="true" class="input-v"></u-code-input>
		</view>
	</u-popup>
</template>

<script>
	export default {
		props: {
			openPopup: {
			    type: Boolean,
			    default: false,
			},
		},
		name: "popupPwd",
		data() {
			return {
				password: "",
			};
		},

		watch: {
			openPopup: function(val, oldVal) {
				this.password = '';
			}
		},

		methods: {
			finish(e) {
				console.log('输入结束，当前值为：' + e);
				this.$emit('payBalanceEvent', this.password);
			},
			
			close() {
			
				this.$emit('close', "");
			}
		},
	}
</script>

<style scoped>
	.payment {
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 20px;
		border-radius: 8px;
		background-color: white;
	}
	.input-v {
		margin-top: 20px;
		margin-bottom: 20px;
	}
</style>