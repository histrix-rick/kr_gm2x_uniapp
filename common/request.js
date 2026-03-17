import ENV_CONFIG from '@/common/env.js';

 function clearCache() {
	 
	uni.removeStorage({
		key: 'clientId',
		success: function (res) {
	
		}
	});

	uni.removeStorage({
		key: 'token',
		success: function (res) {

		}
	});
	uni.removeStorage({
		key: 'userInfo',
		success: function (res) {

		}
	});
	
	let langu = getApp().globalData.language
	getApp().globalData = {
		clientId: "428a8310cd442757ae699df5d894f051",
		token: '',
		language: langu,
	}
}


function networkRequest(options, success, faile) {
	let token = "";
	let clientId = getApp().globalData.clientId;
	if (options.needToken) {
		let cacheToken = getApp().globalData.token;

		if (cacheToken == "" || cacheToken == null || cacheToken == undefined) {
			try {
				cacheToken = uni.getStorageSync("token")
				getApp().globalData.token = cacheToken

			} catch {

			}
		}
		token = 'Bearer ' + cacheToken

	}

	let headers = {};
	let contetType = "application/json";

	if (options.isJson == false) {
		contetType = 'application/x-www-form-urlencoded';
	}
	let lan = getApp().globalData.language;
	let language = "KR";
	if (lan == 'ko') {
		language = "KR"
	}else if (lan == 'zh-Hans') {
		language = "CN"
	}else if (lan == 'en') {
		language = "EN"
	}
	if (options.needToken) {
		headers = {
			'Content-type': contetType,
			"authorization": token,
			"clientId": "428a8310cd442757ae699df5d894f051",
			"language": language,
		}

	} else {
		headers = {
			'Content-type': contetType,
			"clientId": "428a8310cd442757ae699df5d894f051",
			"language": language,
		}
	}
	


	if (options.loading) {
		uni.showLoading({
			mask: true
		})
	}
	// ...options.data
	uni.request({
		url: ENV_CONFIG.baseURL + options.url,
		header: headers,
		data: options.data,
		method: options.method,
		success(res) {
			if (options.loading) {
				uni.hideLoading()
			}
			if (res.data.code == 200) {
				typeof success == 'function' && success(res.data);
				if (options.url === '/user/logout') {
					clearCache()
				}
			} else {
				typeof faile == 'function' && faile(res.data);
				if (res.data.code === 401) {
					//token过期
					clearCache()
					uni.reLaunch({
						url: "/pages/loginRegist/login"
					})
				} else {
					if (res.data.msg) {
						setTimeout(() => {
							uni.showToast({
								title: res.data.msg,
								icon: "none",
							})
						}, 400);
					} else if (res.data.subMsg) {
						setTimeout(() => {
							uni.showToast({
								title: res.data.subMsg,
								icon: "none",
							})
						}, 400);
					}
				}
			}
		},
		fail(res) {
			typeof faile == 'function' && faile(res);
			if (options.loading) {
				uni.hideLoading()
			}
		}
	});
}

//上传文件
const uploadFile = (path, image, success, faile) => {

	let cacheToken = getApp().globalData.token;
	let clientId = getApp().globalData.clientId;
	if (cacheToken == "" || cacheToken == null || cacheToken == undefined) {
		try {
			cacheToken = uni.getStorageSync("token")
			getApp().globalData.token = cacheToken

		} catch {

		}
	}
	cacheToken = 'Bearer ' + cacheToken

	let headers = {
		"authorization": cacheToken,
		"clientid": clientId,
	}
	uni.showLoading({
		mask: true
	})

	let name = "headFile";
	if (path.includes('/api/wallet/addRecharge')) {
		name = "proveFile";
	}

	uni.uploadFile({
		url: ENV_CONFIG.baseURL + path,
		header: headers,
		filePath: image,
		name: name,
		timeout: 30000,
		formData: {
			
		},
		success(res) {
			console.log("文件上传响应", res.data);
			let data = JSON.parse(res.data)
			if (data.code === 200) {
				typeof success == 'function' && success(data.data);
			} else {
				if (data.msg) {
					setTimeout(() => {
						uni.showToast({
							title: data.msg,
							icon: "none",
						})
					}, 400);
				}
				typeof faile == 'function' && faile("上传失败");
			}
		},
		fail(res) {
			typeof faile == 'function' && faile("上传失败");
		},
		complete(res) {
			uni.hideLoading()
		}
	})

}

//用户注册
const userRegist = (data, success, fail) => {
	networkRequest({
		url: "/auth/register",
		method: "POST",
		needToken: false,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//获取验证码
// LOGIN 登录
// CHANGE_PASSWORD 修改密码
// REGISTER 注册
// BIND_PHONE 绑定手机号
// CHANGE_PAY_PASSWORD 修改支付密码
const getSmsCode = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/resource/sms/code" + paramsString,
		method: "GET",
		needToken: false,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//密码登录
const pwdLogin = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/auth/password/login" + paramsString,
		method: "POST",
		needToken: false,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//手机号登录
const phoneCodeLogin = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/auth/get/account" + paramsString,
		method: "POST",
		needToken: false,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//手机号登录后选择账户
const chooseLoginAccount = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/auth/select/account/login" + paramsString,
		method: "POST",
		needToken: false,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//获取可修改密码的账号
const changePasswordAccountList = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/password/get/account" + paramsString,
		method: "POST",
		needToken: false,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//修改登录密码
const changeLoginPassword = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/password/edit" + paramsString,
		method: "POST",
		needToken: true,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//获取商品列表
const goodsList = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/goods/list" + paramsString,
		method: "POST",
		needToken: false,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//获取礼包商品列表
const goodsGiftList = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/package/list" + paramsString,
		method: "POST",
		needToken: false,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//获取商品详情
const  goodsDetail = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/goods/details" + paramsString,
		method: "POST",
		needToken: false,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//获取礼包商品详情
const  giftGoodsDetail = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/package/details" + paramsString,
		method: "POST",
		needToken: false,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//添加到购物车
const addToCart = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/cart/add/goods" + paramsString,
		method: "POST",
		needToken: true,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//获取购物车商品
const cartGoodsList = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/cart/list" + paramsString,
		method: "POST",
		needToken: true,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}


//修改购物车商品数量
const changeCartGoodsNum = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/cart/update/num" + paramsString,
		method: "POST",
		needToken: true,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//删除购物车商品
const deletCartsGoods = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/cart/del" + paramsString,
		method: "POST",
		needToken: true,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//添加地址
const addAddress = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/address/save" + paramsString,
		method: "POST",
		needToken: true,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//查询地址列表
const addressList = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/address/list" + paramsString,
		method: "GET",
		needToken: true,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//修改地址
const editAddress = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/address/update" + paramsString,
		method: "POST",
		needToken: true,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//删除地址
const deleteAddress = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/address/delete" + paramsString,
		method: "DELETE",
		needToken: true,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//创建订单
const createShopOrder = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/order/create/goods" + paramsString,
		method: "POST",
		needToken: true,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//创建礼包订单
const createGitfOrder = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/order/create/package" + paramsString,
		method: "POST",
		needToken: true,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//创建购物车订单
const createCartOrder = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/order/create/cart" + paramsString,
		method: "POST",
		needToken: true,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//修改支付密码
const eidtPayPassword = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/wallet/pwd/change" + paramsString,
		method: "POST",
		needToken: true,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//余额支付订单
const balancePayOrder = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/order/payment/balance" + paramsString,
		method: "POST",
		needToken: true,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//钱包信息
const walletInfo = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/wallet/info" + paramsString,
		method: "GET",
		needToken: true,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//钱包明细信息
const walletDetailInfo = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/wallet/balance/details" + paramsString,
		method: "POST",
		needToken: true,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//抵扣券明细信息
const discountDetailInfo = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/wallet/coupon/details" + paramsString,
		method: "POST",
		needToken: true,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//获取银行卡
const bankCardInfo = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/wallet/bank/list" + paramsString,
		method: "GET",
		needToken: true,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//编辑银行卡
const editBankCard = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/wallet/bank/band" + paramsString,
		method: "POST",
		needToken: true,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//删除银行卡
const deteteBankCard = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/wallet/bank/delete" + paramsString,
		method: "DELETE",
		needToken: true,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//最近转账的人
const transferRecently = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/wallet/newly/transfer" + paramsString,
		method: "POST",
		needToken: true,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//转账
const transfer = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/wallet/transfer" + paramsString,
		method: "POST",
		needToken: true,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//支付密码修改前
const payPwdReady = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/wallet/pwd/verify" + paramsString,
		method: "POST",
		needToken: true,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//首页banner轮播图
const homeBannerImages = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/config/banner" + paramsString,
		method: "POST",
		needToken: true,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//用户信息
const userInfo = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/user/info" + paramsString,
		method: "POST",
		needToken: true,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//用户待付款数量
const orderRedPoint = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/user/waitPayOrderCount" + paramsString,
		method: "POST",
		needToken: true,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//修改昵称
const editNickName = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/user/updateNickname" + paramsString,
		method: "POST",
		needToken: true,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//获取支付方式
const payWay = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/config/payMethod" + paramsString,
		method: "POST",
		needToken: true,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//查询运费
const shippingFee = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/config/shippingFee" + paramsString,
		method: "POST",
		needToken: true,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//订单列表
const orderList = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/order/page" + paramsString,
		method: "POST",
		needToken: true,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//提现费率
const withdrawRateInfo = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/config/withdrawalConfig" + paramsString,
		method: "POST",
		needToken: true,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//提现
const withdraw = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/wallet/withdrawal" + paramsString,
		method: "POST",
		needToken: true,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//提现记录
const withdrawHistory = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/wallet/withdrawal/list" + paramsString,
		method: "POST",
		needToken: true,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//取消订单
const cancelOrder = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/order/cancel" + paramsString,
		method: "POST",
		needToken: true,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}


//确认收货
const confirmOrder = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/order/confirm" + paramsString,
		method: "POST",
		needToken: true,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//用户返本
const userMoneyReturn = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/user/userBuyReturn" + paramsString,
		method: "POST",
		needToken: true,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//用户升级信息
const userLevelUpInfo = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/user/upgradeInfo" + paramsString,
		method: "POST",
		needToken: true,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//用户收益信息
const userIncomeInfo = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/user/userIncome" + paramsString,
		method: "POST",
		needToken: true,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//用户业绩信息
const userPerforInfo = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/user/userPerformance" + paramsString,
		method: "POST",
		needToken: true,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//用户收益明细
const userIncomeDetail = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/user/userIncomeDetail" + paramsString,
		method: "POST",
		needToken: true,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//用户业绩明细
const userPerformanceDetail = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/user/userPerformanceDetail" + paramsString,
		method: "POST",
		needToken: true,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//我的粉丝
const myFansList = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/userRelation/myFans" + paramsString,
		method: "GET",
		needToken: true,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//修改节点
const editFans = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/userRelation/updateUserParentUserId" + paramsString,
		method: "POST",
		needToken: true,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//收益类型总数
const userIncomeType = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/user/userIncome/total" + paramsString,
		method: "POST",
		needToken: true,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//获取协议
const agreement = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/config/agreement" + paramsString,
		method: "POST",
		needToken: false,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//获取活动规则
const promotionRule = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/activity/current" + paramsString,
		method: "GET",
		needToken: true,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//根据经纬度获取是否在打卡范围内
const lonLatAear = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/activity/isInClockRangeByLocation" + paramsString,
		method: "POST",
		needToken: true,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//活动打卡
const promotionSign = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/activity/clock" + paramsString,
		method: "POST",
		needToken: true,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//活动打卡记录
const promotionHostory = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/activity/clock/list" + paramsString,
		method: "GET",
		needToken: true,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//工作室列表
const officeList = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/activity/workroom/list" + paramsString,
		method: "GET",
		needToken: true,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}


//奖品领取记录
const pirzeHistory = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/activity/getAward/list" + paramsString,
		method: "GET",
		needToken: true,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//领取奖品
const takePrize = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/activity/getAward" + paramsString,
		method: "POST",
		needToken: true,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//打卡信息
const signInfo = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/activity/current/clockInfo" + paramsString,
		method: "GET",
		needToken: true,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}


//注销账号
const deleteAccount = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/user/logout" + paramsString,
		method: "POST",
		needToken: true,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//模糊查询地址
const findAddress = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/config/searchAddress" + paramsString,
		method: "POST",
		needToken: true,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//获取运费配置
const feeConfig = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/config/addressShippingFee" + paramsString,
		method: "POST",
		needToken: true,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//获取配送方式
const logisticsTypeInfo = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/config/usableSendType/list" + paramsString,
		method: "POST",
		needToken: true,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//确认提货
const confirmOfficeOrder = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/order/confirm/take" + paramsString,
		method: "POST",
		needToken: true,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//获取用户关系树
const userTreeInfo = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/user/tree" + paramsString,
		method: "POST",
		needToken: true,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//获取公司信息
const companyInfo = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/config/companyInfo" + paramsString,
		method: "POST",
		needToken: false,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//获取首页商城配置
const homeShopCateInfo = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/config/navigation" + paramsString,
		method: "POST",
		needToken: false,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//获取新闻列表
const homeNesInfo = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/config/information" + paramsString,
		method: "POST",
		needToken: false,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//商品搜索
const searchGoods = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/goods/searchGoods" + paramsString,
		method: "POST",
		needToken: false,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//分享配置
const shareConfig = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/config/shareConfig" + paramsString,
		method: "POST",
		needToken: false,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//获取App版本信息
const appVersion = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/appUpload/version" + paramsString,
		method: "GET",
		needToken: false,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//获取easypay信息
const easypayInfo = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/order/payment/online" + paramsString,
		method: "POST",
		needToken: true,
		loading: true,
		isJson: true,
		data,
	}, success, fail);
}

//投资商城是否下单
const canCreateOrder = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/config/investBuyOrderOpen" + paramsString,
		method: "POST",
		needToken: true,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}

//验证订单是否支付成功
const verifyOrderPay = (data, paramsString, success, fail) => {
	networkRequest({
		url: "/order/verify/pay" + paramsString,
		method: "POST",
		needToken: true,
		loading: false,
		isJson: true,
		data,
	}, success, fail);
}



export default {
	userRegist,
	getSmsCode,
	pwdLogin,
	phoneCodeLogin,
	chooseLoginAccount,
	changePasswordAccountList,
	clearCache,
	changeLoginPassword,
	goodsList,
	goodsGiftList,
	goodsDetail,
	addToCart,
	cartGoodsList,
	changeCartGoodsNum,
	deletCartsGoods,
	giftGoodsDetail,
	addAddress,
	addressList,
	editAddress,
	deleteAddress,
	createShopOrder,
	eidtPayPassword,
	createCartOrder,
	createGitfOrder,
	balancePayOrder,
	walletInfo,
	walletDetailInfo,
	editBankCard,
	bankCardInfo,
	deteteBankCard,
	transferRecently,
	transfer,
	payPwdReady,
	withdrawRateInfo,
	homeBannerImages,
	userInfo,
	orderRedPoint,
	uploadFile,
	editNickName,
	payWay,
	shippingFee,
	orderList,
	discountDetailInfo,
	withdraw,
	withdrawHistory,
	cancelOrder,
	confirmOrder,
	userMoneyReturn,
	userLevelUpInfo,
	userIncomeInfo,
	userPerforInfo,
	userIncomeDetail,
	userPerformanceDetail,
	myFansList,
	editFans,
	userIncomeType,
	agreement,
	promotionRule,
	lonLatAear,
	promotionSign,
	promotionHostory,
	officeList,
	pirzeHistory,
	takePrize,
	signInfo,
	deleteAccount,
	findAddress,
	feeConfig,
	logisticsTypeInfo,
	confirmOfficeOrder,
	userTreeInfo,
	companyInfo,
	homeShopCateInfo,
	homeNesInfo,
	searchGoods,
	shareConfig,
	appVersion,
	easypayInfo,
	canCreateOrder,
	verifyOrderPay
}





