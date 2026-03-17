

//加法
export function accAdd(arg1,arg2){ 
	if (arg1 != undefined && arg2 != undefined) {
		var r1,r2,m;
		try{r1=arg1.toString().split(".")[1].length}catch(e){r1=0} 
		try{r2=arg2.toString().split(".")[1].length}catch(e){r2=0} 
		m=Math.pow(10,Math.max(r1,r2)) 
		return (arg1*m+arg2*m)/m 
		
	}else {
		return 0
	}
} 

//乘法
export function accMul(arg1,arg2){ 
	
	if (arg1 != undefined && arg2 != undefined) {
		var s1,s2,m = 0
		if (typeof arg1 === 'number') {
			s1=arg1.toString()
		}else {
			s1 =arg1;
		}
		if (typeof arg2 === 'number') {
			s2=arg2.toString()
		}else {
			s2 = arg2
		}
		// var m=0,s1=arg1.toString(),s2=arg2.toString();
		try{m+=s1.split(".")[1].length}catch(e){} 
		try{m+=s2.split(".")[1].length}catch(e){} 
		return Number(s1.replace(".",""))*Number(s2.replace(".",""))/Math.pow(10,m) 
		
	}else {
		return 0
	}
  
} 

export function formatCurrency(number) {
  // 将数字转换为字符串并去除小数点前两位之前的0
  const numberStr = number.toFixed(2).replace(/^0+/, '');
  // 使用正则表达式将每三个数字分隔
  const formatted = numberStr.replace(/\d{1,3}(?=(\d{3})+(\.\d*)?$)/g, '$&,');
  // 如果小数部分为00，则去除小数点和零
  return formatted.replace(/,\d{2}$/, '');
}