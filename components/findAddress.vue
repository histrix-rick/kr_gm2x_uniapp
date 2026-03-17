<template>
	<view>
		<uni-popup ref="addressPopup" type="center">
			<div id="layer" class="vvvv">
			</div>
		</uni-popup>
	</view>
</template>

<script>
	import request from '@/common/request.js';
	export default {
	    props: {
			showFindAddress: {
			    type: Boolean,
			    default: false,
			},
		},
		
		watch: {
		    showFindAddress(val, valOld){  
		         this.$refs.addressPopup.open();
				 this.addressList = [];
				const __this = this;
				setTimeout(function() {
					__this.loadView2()
				}, 500);
		  }
		},
		
		data() {
		    return {
				requestFinsh: true,
		        addressList: [],
		    };
		},
		
		
		 methods: { 
			 chooseAddress(item) {
				this.$emit("chooseAddress", item);
				this.$refs.addressPopup.close();
			 },
			 
			 
			 loadView2() {
				 const __this = this;
			 	var element_layer = document.getElementById('layer');
			 	new daum.Postcode({
			 		oncomplete: function(data) {
			 			// 검색결과 항목을 클릭했을때 실행할 코드를 작성하는 부분.
			 
			 			// 각 주소의 노출 규칙에 따라 주소를 조합한다.
			 			// 내려오는 변수가 값이 없는 경우엔 공백('')값을 가지므로, 이를 참고하여 분기 한다.
			 			var addr = ''; // 주소 변수
			 			var extraAddr = ''; // 참고항목 변수
			 
			 			//사용자가 선택한 주소 타입에 따라 해당 주소 값을 가져온다.
			 			if (data.userSelectedType === 'R') { // 사용자가 도로명 주소를 선택했을 경우
			 				addr = data.roadAddress;
			 			} else { // 사용자가 지번 주소를 선택했을 경우(J)
			 				addr = data.jibunAddress;
			 			}
			 
			 			// 사용자가 선택한 주소가 도로명 타입일때 참고항목을 조합한다.
			 			if (data.userSelectedType === 'R') {
			 				// 법정동명이 있을 경우 추가한다. (법정리는 제외)
			 				// 법정동의 경우 마지막 문자가 "동/로/가"로 끝난다.
			 				if (data.bname !== '' && /[동|로|가]$/g.test(data.bname)) {
			 					extraAddr += data.bname;
			 				}
			 				// 건물명이 있고, 공동주택일 경우 추가한다.
			 				if (data.buildingName !== '' && data.apartment === 'Y') {
			 					extraAddr += (extraAddr !== '' ? ', ' + data.buildingName : data.buildingName);
			 				}
			 				// 표시할 참고항목이 있을 경우, 괄호까지 추가한 최종 문자열을 만든다.
			 				if (extraAddr !== '') {
			 					extraAddr = ' (' + extraAddr + ')';
			 				}
			 			} 
			 
			 			// 우편번호와 주소 정보를 해당 필드에 넣는다.
			 			// document.getElementById('sample2_postcode').value = data.zonecode;
			 			// document.getElementById("sample2_address").value = addr;
			 			let item = {postCode: data.zonecode, address: addr};
						__this.chooseAddress(item)
			 
			 			// iframe을 넣은 element를 안보이게 한다.
			 			// (autoClose:false 기능을 이용한다면, 아래 코드를 제거해야 화면에서 사라지지 않는다.)
			 			// element_layer.style.display = 'none';
			 		},
			 		width: '100%',
			 		height: '100%',
			 		maxSuggestItems: 5
			 	}).embed(element_layer);
			 	  element_layer.style.display = 'block';
			 	
			 },
			 
		
 		 }
	}

</script>

<style scoped>
	.content-v {
		background-color: white;
		padding: 10px;
		width: 90vw;
		display: block;
		flex-direction: column;
		height: 500px;
		align-items: center;
	}
	.title {
		font-size: 16px;
		color: #000000;
		font-weight: bold;
	}
	.search-v {
		width: 90vw;
	}
	.scroll-V {
		height: calc(500px - 100px);
		width: 100%;
	}
	.address-item {
		color: #333333;
		font-size: 14px;
		padding: 10px;
		border-bottom: #efefef 1px solid;
	}

.vvvv {
	height: 400px;
	width: 90vw;
}
</style>