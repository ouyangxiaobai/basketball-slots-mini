
var vm = new Vue({
	el:'#rrapp',
	data:{
		show: 'status',
		title: null,
		member: {},
		category: {},
		appoint: [],
		memberinfos:[],
		categoryList: [],
		times: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
		q:{
			gymName: "",
			goodsType: "",
			categoryId: "",
			realName: ""
		},
		order: {
			memberId: "",
			appointDate: "",
			categoryId: "",
			orderGymList: [],
			goodsId: "",
			orderStatus: "",
			totalAmount: "",
			orderType: "",
			orderStatus: ""
		},
		ordergoods: {},
		goodsAppoint: {},
		dates: [],
		categoryId: '',
		mybooks: [],
		myprice:[]
	},
	methods: {
		initDate: function(){
			var dates = [];
			for (var i = 0; i < 7; i++) {
				dates.push(formatDate(new Date(), i));
			}
			console.log(dates);
			this.dates = dates;
			$.get(baseURL + "goods/category/getAll", function(r){
				vm.categoryList = r.categoryList;
			});
			
			var loc = location.href;
			var n1 = loc.length;//地址的总长度
			var n2 = loc.indexOf("=");//取得=号的位置
			var id = decodeURI(loc.substr(n2+1, n1-n2));//从=号后面的内容
			$.get(baseURL + "member/memberinfo/info/"+id, function(r){
                vm.member = r.userInfo;
            });
			
		},
		changeDate: function(e){
			var categoryId=$("#selectCategory").find("option:selected").val();
			var date=$("#selectTime").find("option:selected").val();
			vm.statusDetail(categoryId, date);
			if(vm.myprice.length > 0){
				for(var y=0;y<vm.myprice.length;y++){
					vm.myprice.splice(y,1);
				}
				for(var y=0;y<vm.mybooks.length;y++){
					vm.mybooks.splice(y);
					vm.order.orderGymList.splice(y);
				}
			}
		},
		statusDetail: function(categoryId, date) {
			if(!vm.categoryId){
				vm.categoryId = categoryId;
			}
			if(!date){
				date = vm.dates[0];
			}
        	vm.show = 'status';
        	$.getJSON(baseURL + "goodsappoint/getInfo", {appointDate: date, categoryId: categoryId}, function(res){
        		var appoint = JSON.parse(res.goodsAppoint.json);
        		vm.goodsAppoint = res.goodsAppoint;
        		for (var i = 0; i < appoint.length; i++) {
    				for (var j = 0; j < appoint[i].timeList.length; j++) {
//    					判断当天整点时间大小
    					var date=$("#selectTime").find("option:selected").val();
    					if(!date){
    						date = vm.dates[0];
    					}
    					var a = new Date(date);
    					var _a = a.toLocaleDateString().split('/').join('-');
    					var d = new Date();
    					var time = d.toLocaleDateString().split('/').join('-');
    					if(time == _a){
    						var h = d.getHours();
    						if(appoint[i].timeList[j].time < h || appoint[i].timeList[j].time == h/*当天当前的整点时间*/){
    							appoint[i].timeList[j].status = 0
    						}
    					}
    				}
    			}
        		vm.appoint = appoint;
        	})
        	return;
		},
		changeStatus: function(goodsId, time, price, status){
			if(status == 0 || status == 2){
				alert("场地停用或已预定");
				return;
			}
			var mycategory=$("#selectCategory").find("option:selected").val();
			var mydate=$("#selectTime").find("option:selected").val();
			if(mydate == "" || mycategory == ""){
				alert('请选择项目或日期');
				return;
			}
			var memberId=vm.member.memberId;
			var goodId=goodsId;//场地Id
			var times = time;//选择时间
			var statu=status;
				
			var appoint = vm.appoint;
			if(status == 3){
				for (var i = 0; i < appoint.length; i++) {
					if(appoint[i].goodsId == goodId){
						for (var j = 0; j < appoint[i].timeList.length; j++) {
							if(appoint[i].timeList[j].time == time){
								var mybook = vm.mybooks;
								var z_price;
								for(var x = 0; x < mybook.length;x++){
									if(mybook[x].goodsId == goodId){
										if(mybook[x].appointHour == time){
//											var prices=parseFloat(vm.myprice[0].price)-parseFloat(price);
											var prices = vm.calculNum("sub",vm.myprice[0].price,price);
											z_price=Math.floor(parseFloat(prices) * 100) / 100 ;
											vm.order.orderGymList.splice(x, 1);
											mybook.splice(x, 1);
											for(var y=0;y<vm.myprice.length;y++){
												vm.myprice.splice(y,1);
											}
										}
									}
								}
								if(z_price != 0){
									
									appoint[i].timeList[j].status = 1;
									appoint[i].timeList[j].price = price;
									
									vm.myprice.push({'price': z_price});
									vm.order.totalAmount=z_price;
								}else{
									appoint[i].timeList[j].status = 1;
									appoint[i].timeList[j].price = price;
								}
								vm.mybooks=mybook;
//								vm.appoint = appoint;
//								return;
							}
							}
						}
					}
				}else{
					for(var a = 0; a < appoint.length; a++){
						if(appoint[a].goodsId == goodId){
							for (var b = 0; b < appoint[a].timeList.length; b++) {
								if(appoint[a].timeList[b].time == time){
									if(vm.myprice.length == 0){
										var prices=Math.floor(parseFloat(price) * 100) / 100 ;
										vm.myprice.push({'price': prices});
										
										vm.order.memberId=memberId;
										vm.order.appointDate=mydate;
										vm.order.categoryId=mycategory;
										vm.order.orderStatus=3;
										vm.order.totalAmount=prices;
										vm.order.orderType=1;
										vm.order.orderStatus=1;
										
										appoint[a].timeList[b].status = 3;
										appoint[a].timeList[b].price = price;
										
										vm.order.orderGymList.push({'appointHour': times, 'price': prices,'goodsId':goodsId});
										vm.mybooks.push({'appointHour': times, 'price': prices,'goodsId':goodsId});
//										var mybook = vm.mybooks;
									}else{
//										var prices = parseFloat(vm.myprice[0].price) + parseFloat(price);
										var prices = vm.calculNum("add",vm.myprice[0].price,price);
										for(var x=0;x<vm.myprice.length;x++){
											vm.myprice.splice(x,1);
										}
										
										var k_price=Math.floor(parseFloat(prices) * 100) / 100 ;
										vm.myprice.push({'price': k_price});
										vm.order.totalAmount=k_price;
										
										appoint[a].timeList[b].status = 3;
										appoint[a].timeList[b].price = price;
										
										vm.order.orderGymList.push({'appointHour': times, 'price': price,'goodsId':goodsId});
										vm.mybooks.push({'appointHour': times, 'price': price,'goodsId':goodsId});
//										var mybook = vm.mybooks;
									}
								}
							}
						}
					}
				}
				vm.appoint = appoint;
				return;
		},
		//js 加减法
		calculNum: function(type, num1, num2) {
	        var sq1, sq2, m;
	        try {
	            sq1 = num1.toString().split(".")[1].length;
	        }
	        catch (e) {
	            sq1 = 0;
	        }
	        try {
	            sq2 = num2.toString().split(".")[1].length;
	        }
	        catch (e) {
	            sq2 = 0;
	        }
	        m = Math.pow(10, Math.max(sq1, sq2));
	        return type == "add" ? (num1 * m + num2 * m) / m : (num1 * m - num2 * m) / m;
	    },
		//预定订单
		saveOrder: function(){
			
			$.ajax({
				type: "POST",
			    url: baseURL + "order/save",
                contentType: "application/json",
			    data: JSON.stringify(vm.order),
			    success: function(r){
			    	if(r.code === 0){
			    		var orderNum = r.orderNum;
			    		 var html = '<div style="padding:20px">' +
							'<label class="radio-inline">'+
			                '支付方式:'+
			                '</label>'+
			                '<label class="radio-inline">'+
							'<input name="payType" type="radio" value="6">支付宝 '+
							'</label>'+
							'<label class="radio-inline">'+
							'<input type="radio" name="payType" value="7">微信'+
							'</label>'+
							'<label class="radio-inline">'+
							'<input type="radio" name="payType" value="8">银联卡'+
							'</label>'+
							'<label class="radio-inline">'+
							'<input type="radio" name="payType" value="9">现金'+
							'</label>'+
							'<label class="radio-inline">'+
							'<input type="radio" name="payType" value="4">余额'+
							'</label>'+
							'</div>';
			            layer.open({
			                type: 1,
			                title:'支付方式',
			                area: '480px',
			                shadeClose: true,
			                content: html,
			                btn: ['付款','待付款'],
			                yes: function(index){
			                	var payType = $('input[name="payType"]:checked').val();
			                    if (payType == null) {
			                    	alert("请选择支付方式")
									return;
								}
			                    layer.close(index);
			                    $.getJSON(baseURL + "order/payment?orderNum="+orderNum+"&payType="+payType,function(res){
			                        if(res.code == 0){
			                        	alert('操作成功', function(index){
			                        		parent.location.href = baseURL + 'modules/order/order.html';
			    						});
			                        }else{
			                        	layer.alert(res.msg+",请赶快付款!", {icon: 5,time:3000});
			                        }	
			                    })
			                },btn2: function(index){
			                	alert('操作成功', function(index){
	                        		parent.location.href = baseURL + 'modules/order/order.html';
	    						});
			                },
			                end: function () {//无论是确认还是取消，只要层被销毁了，end都会执行，不携带任何参数。layer.open关闭事件
			                	layer.alert("订单已预定,请赶快付款!", {icon: 6,time:3000});
			                	setTimeout("location.href = baseURL + 'modules/order/order.html';",3000);
			                }
			            });
					}else{
						alert(r.msg);
					}
				}
			});
		},
		
		saveStatus: function(){
			var appoint = vm.appoint;
			for (var i = 0; i < appoint.length; i++) {
				for (var j = 0; j < appoint[i].timeList.length; j++) {
					if(appoint[i].timeList[j].status == 3){
						appoint[i].timeList[j].status = 2
					}
				}
			}
			var goodsAppoint = vm.goodsAppoint;
			goodsAppoint.json = JSON.stringify(appoint);
			$.ajax({
				type: "POST",
			    url: baseURL + "goodsappoint/update",
                contentType: "application/json",
			    data: JSON.stringify(goodsAppoint),
			    success: function(r){
			    	if(r.code === 0){
//						alert('操作成功', function(index){
//							
//						});
					}else{
						alert(r.msg);
					}
				}
			});
		},
		reload: function(){
			parent.location.href = baseURL + 'modules/member/memberinfo.html';
		},
		getInfo: function(categoryId){
			$.get(baseURL + "goods/category/info/"+categoryId, function(r){
                vm.category = r.category;
            });
		},
	},
	created: function(){
		this.initDate()
	}
});