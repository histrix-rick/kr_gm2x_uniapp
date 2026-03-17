let baseURL = 'https://t-api.gm2xtea.com';
// let baseURL = "http://192.168.0.100:8081";
let hostUrl = 'https://t-mall.gm2xtea.com';

//1测试 2生产
let env = 1

// let appVersion = "normal";
let appVersion = "google"



if (env == 1) {
	let baseURL = 'https://t-api.gm2xtea.com';
	let hostUrl = 'https://t-mall.gm2xtea.com';
}


if (env == 2) {
	baseURL = 'https://api.gm2xtea.com';
	hostUrl = 'https://mall.gm2xtea.com';
}

if (env == 3) {
	baseURL = 'http://localhost:8081';
	hostUrl = 'http://localhost:8080';
}

export default {
	baseURL,
	hostUrl,
	appVersion
}