$(function () {
	
	var columns = [			
	   			{ checkbox: true, align: 'center' },
				{ title: '订单编号', field: 'orderNum', width: 128 },
				/*{ title: '头像', field: 'member.avatarUrl', width: 66,  
					formatter: function (value, options, row) {
						return '<img width="50px" height="50px" src="'+value+'" />';
					}	
				},*/ 
				{ title: '姓名', field: 'member.realName' }, 			
				{ title: '手机号码', field: 'member.mobile' }, 			
				{ title: '项目', field: 'orderCategory.categoryName' },
//				{ title: '订单类型', field: 'orderType', formatter: function(value, row, index){
//					if(value == 1){
//						return '<span class="label label-default">团体</span>';
//					}else if(value == 2){
//						return '<span class="label label-primary">个人</span>';
//					}
//				}},
				{ title: '订单金额', field: 'totalAmount' },
				{ title: '预约日期', field: 'appointDate' },
				{ title: '场地时间', field: 'orderGymList',formatter: function(value, row, index){
					var result = "";
//					if(row.orderCategory && (row.orderCategory.categoryId == 6 || row.orderCategory.categoryId == 8)){
//						for(var i = 0; i < value.length; i++){
//							result += '<div style="margin-bottom:2px"><span class="label label-primary">'+value[i].gymName+' X'+value[i].buyNum+'</span></div>';
//						}
//					}else{
						for(var i = 0; i < value.length; i++){
							result += '<div style="margin-bottom:2px"><span class="label label-primary">'+value[i].gymName+' '+value[i].appointHour+':00-'+(value[i].appointHour+1)+':00</span></div>';
						}
//					}
					return result;
				}},
				{ title: '订单状态', field: 'orderStatus',formatter: function(value, row, index){
					if(value == 0){
						return '<span class="label label-default">已取消</span>';
					}else if(value == 1){
						return "<span class='label label-primary' onClick='vm.payment("+row.orderNum+")' >待付款</span>";
					}else if(value == 2){
						return '<span class="label label-warning">未完成</span>';
					}else if(value == 3){
						return '<span class="label label-info">已完成</span>';
					}
				}}, 			
				{ title: '下单时间', field: 'createTime' }
	        ];
	
	$("#table").bootstrapTable({
        url: baseURL + 'order/list',
        cache: false,
        striped: true,
        pagination: true,
        pageSize: 10,
        pageNumber: 1,
        sidePagination: 'server',
        columns: columns,
        queryParams: function (params) {
        	return {
	        	page: params.offset / 10 + 1,
	        	limit: params.limit,
	        	mobile: vm.q.mobile,
	        	orderStatus: vm.q.orderStatus,
	        	types: '1,2'
        	}
        }
	});
	
});

var vm = new Vue({
	el:'#rrapp',
	data:{
		showList: true,
		title: null,
		order: {
			orderShipment: {}
		},
		q: {
			orderNum: "",
			mobile: '',
			orderStatus: -1
		}
	},
	methods: {
		query: function () {
			vm.reload();
		},
		exportExcel: function () {
			window.location.href = baseURL + "order/exportExcel?token="+token
		},
		add: function(){
			vm.showList = false;
			vm.title = "新增";
			vm.order = {};
		},
		update: function (event) {
			var orderId = getSelectedVal("orderId");
			if(orderId == null){
				return ;
			}
			vm.showList = false;
            vm.title = "修改";
            
            vm.getInfo(orderId)
		},
		saveOrUpdate: function (event) {
			var url = vm.order.orderId == null ? "order/save" : "order/update";
			$.ajax({
				type: "POST",
			    url: baseURL + url,
                contentType: "application/json",
			    data: JSON.stringify(vm.order),
			    success: function(r){
			    	if(r.code === 0){
						alert('操作成功', function(index){
							vm.reload();
						});
					}else{
						alert(r.msg);
					}
				}
			});
		},
		del: function (event) {
			var orderIds = getSelectedVals("orderId");
			if(orderIds == null){
				return ;
			}
			
			confirm('确定要删除选中的记录？', function(){
				$.ajax({
					type: "POST",
				    url: baseURL + "order/delete",
                    contentType: "application/json",
				    data: JSON.stringify(orderIds),
				    success: function(r){
						if(r.code == 0){
							alert('操作成功', function(index){
								vm.reload();
							});
						}else{
							alert(r.msg);
						}
					}
				});
			});
		},
		getInfo: function(orderId){
			$.get(baseURL + "order/info/"+orderId, function(r){
                vm.order = r.order;
            });
		},
		complete: function(){
			var orderId = getSelectedVal("orderId");
			if(orderId == null){
				return ;
			}
			$.get(baseURL + "order/confirmAppoint?orderId="+orderId+'&orderStatus=3', function(r){
                vm.reload();
            });
		},
		reload: function (event) {
			vm.showList = true;
			$('#table').bootstrapTable('refresh',  {pageNumber: 1,pageSize:10, query: {mobile: vm.q.mobile, orderNum: vm.q.orderNum, orderStatus: vm.q.orderStatus}})
		},
		detail: function(id){
			vm.showList = false;
			vm.title = "详情";
			vm.getInfo(id);
		},
		sendGoods: function(orderId){
			if(orderId == null){
				return ;
			}

			var list = [];
            $.ajax({url:'/logisticscompany/getAll', async: false, success:function(data){
            	if (data && data.list) {
                    list = data.list;
				}
            }})

			var html = '';

            html += '<div style="padding:10px">快递公司：<select name="logisticsCompanyId">';
            list.map(function (v) { html += '<option value="'+ v.id +'">'+ v.logisticsName +'</option>'; })
            html += '</select></div>';

			html += '<div style="padding:10px">快递单号：<input name="courierNum" /></div>';

			layer.open({
			  type: 1,
			  shade: false,
			  content: html,
			  btn: ['确定'],
			  yes: function(index){
				  var logisticsCompanyId = $("select[name='logisticsCompanyId']").val();
				  
				  var logisticsCompanyName = $("select[name='logisticsCompanyId']").text();

				  var courierNum = $("input[name='courierNum']").val();
				  if(courierNum == ""){
					  alert("请填写快递单号");
					  return;
				  }
				  layer.close(index);
				  $.ajax({
						type: "POST",
					    url: baseURL + "order/sendGoods/" + orderId,
					    data: 'courierNum=' + courierNum + '&logisticsCompanyId=' + logisticsCompanyId + "&logisticsCompanyName=" + logisticsCompanyName,
					    success: function(r){
							if(r.code == 0){
								alert('操作成功', function(index){
									vm.reload();
								});
							}else{
								alert(r.msg);
							}
						}
					});
			  }
			});
		},
		
		//订单二维码生成
		showQrcode: function(orderNum){
			$.get(baseURL + "order/showcord/"+orderNum, function(r){
				vm.qrcode = r.qrCode;
				var img = "<img src='"+vm.qrcode+"' id='qrcode' width='300px' height='300px'/>"
	                layer.tab({
	                  area: ['500px', '400px'],
	                  tab: [{
	                    title: '二维码', 
	                    content: img
	                  }]
	                });
			});
		},
		
		/*待付款*/
		payment: function(orderNum){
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
            btn: ['付款'],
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
                    		vm.reload();
						});
                    }else{
						alert(res.msg);
					}
                })
            }
        });
		},
		
		/*订单取消*/
		unsub: function(){
			var orderId = getSelectedVal("orderId");
			var statu = getSelectedVal("orderStatus");
			
			if(orderId == null){
				return;
			}
			if(statu==0){
				alert('订单已取消');
				return ;
			}
			if(statu==3){
				alert('订单已完成');
				return ;
			}
			confirm('确定要取消选中的订单？', function(){
				$.ajax({
					type: "POST",
				    url: baseURL + "order/celOrder",
                    contentType: "application/json",
				    data: JSON.stringify(orderId),
				    success: function(r){
						if(r.code == 0){
							alert('操作成功', function(index){
								vm.reload();
							});
						}else{
							alert(r.msg);
						}
					}
				});
			});
			
		}
		
	}
});