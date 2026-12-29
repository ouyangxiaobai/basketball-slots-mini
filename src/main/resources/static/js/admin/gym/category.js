$(function () {
	var columns = [
	    { checkbox: true, align: 'center' },
	    { title: 'Banner', field: 'bannerUrl', width: '200px', formatter: function(value, row, index){
        	return '<img width="150px" src="'+value+'"></img>';
	    } }, 	
        { title: '图片', field: 'picUrl', formatter: function(value, row, index){
        	return '<img width="50px" src="'+value+'"></img>';
	    } }, 			
	    { title: '项目名称', field: 'categoryName' },
	    { title: '价格/小时', field: 'price' },
		{ title: '排序', field: 'sort' },
        { title: '操作', field: '', formatter: function(value, row, index){
			return '<a href="javascript:void(0)" onClick="vm.statusDetail('+row.id+')">查看状态</a>';
		}}
    ];
	
	$("#table").bootstrapTable({
        url: baseURL + 'gym/category/list',
        cache: false,
        striped: true,
        pagination: true,
        pageSize: 10,
        pageNumber: 1,
        sidePagination: 'server',
        pageList: [10, 25, 50],
        columns: columns,
        queryParams: function (params) {
        	return {
	        	page: params.offset / 10 + 1,
	        	limit: params.limit
        	}
        }
   });
});

var vm = new Vue({
	el:'#rrapp',
	data:{
		show: 'list',
		title: null,
		category: {},
		appoint: [],
		times: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
		gymAppoint: {},
		dates: [],
		id: ''
	},
	methods: {
		initDate: function(){
			var dates = [];
			for (var i = 0; i < 8; i++) {
				dates.push(addDate(new Date(), i, 'yyyy-mm-dd'));
			}
			console.log(dates);
			this.dates = dates;
		},
		query: function () {
			vm.reload();
		},
		changeDate: function(e){
			console.log(e);
			vm.statusDetail(vm.id, e.target.value);
		},
		statusDetail: function(id, date) {
			if(!vm.id){
				vm.id = id;
			}
			if(!date){
				date = vm.dates[0];
			}
        	vm.show = 'status';
        	$.getJSON(baseURL + "gymappoint/getInfo", {appointDate: date, categoryId: id}, function(res){
        		$("#selectDate").val(date);
        		var appoint = JSON.parse(res.gymAppoint.json);
        		vm.gymAppoint = res.gymAppoint;
        		vm.appoint = appoint;
        	})
        	return;
		},
		getChecked: function(s, status){
			if(s == status){
				return 'checked';
			}
			return '';
		},
		
		//竖行botton
		checkradio: function(time){
//			var checked = $("input[type='checkbox']").is(':checked');
//			$("input[type='checkbox']").not($(this)).removeAttr("checked");
//			if (checked == true){
				var html = '<div style="padding:20px">'+
				'<input name="price" placeholder="请输入价格"/><br><br>'+
				'<label class="radio-inline">'+
				'<input type="radio" name="status" value="1">可预定'+
				'</label>'+
				'<label class="radio-inline">'+
				'<input type="radio" name="status" value="0">停用'+
				'</label></div>';			
				layer.open({
					type: 1,
					shadeClose: true,
					shade: 0.3,
					content: html,
					btn: ['确定'],
					yes: function(index){
						var status = $('input[name="status"]:checked').val();
						var price = $('input[name="price"]').val();
						layer.close(index);
						var appoint = vm.appoint;
						for (var i = 0; i < appoint.length; i++) {
							for (var j = 0; j < appoint[i].timeList.length; j++) {
								if(appoint[i].timeList[j].time == time){
									if(appoint[i].timeList[j].status != 2){
										if(status != undefined ){
											appoint[i].timeList[j].status = status;
										}
										if(appoint[i].timeList[j].status != 1){
											if("" != price){
												appoint[i].timeList[j].price = price;
											}
										}
									}
								}
							}
						}
						vm.appoint = appoint;
						return;
					}
//					end: function () {//无论是确认还是取消，只要层被销毁了，end都会执行，不携带任何参数。layer.open关闭事件
//						$("input[type='checkbox']").not($(this)).removeAttr("checked");
//						location.reload();　　//layer.open关闭刷新
//		            }
				});
//			}
		},
		//横行botton
		checkbutton: function(gymName){
			var html = '<div style="padding:20px">'+
			'<input name="price" placeholder="请输入价格"/><br><br>'+
			'<label class="radio-inline">'+
			'<input type="radio" name="status" value="1">可预定'+
			'</label>'+
			'<label class="radio-inline">'+
			'<input type="radio" name="status" value="0">停用'+
			'</label></div>';			
			layer.open({
				type: 1,
				shadeClose: true,
				shade: 0.3,
				content: html,
				btn: ['确定'],
				yes: function(index){
					var status = $('input[name="status"]:checked').val();
					var price = $('input[name="price"]').val();
					layer.close(index);
					var appoint = vm.appoint;
					for (var i = 0; i < appoint.length; i++) {
						if(appoint[i].gymName == gymName){
							for (var j = 0; j < appoint[i].timeList.length; j++) {
								if(appoint[i].timeList[j].status != 2){
									if(status != undefined ){
										appoint[i].timeList[j].status = status;
									}
									if(appoint[i].timeList[j].status != 1){
										if("" != price){
											appoint[i].timeList[j].price = price;
										}
									}
								}
							}
						}
					}
					vm.appoint = appoint;
					return;
				}
			});
		},
		
		changeStatus: function(gymId, time, price, status){
			
			var html = '<div style="padding:20px">'+
			'<input name="price" placeholder="请输入价格" value="'+price+'" /><br><br>'+
			'<label class="radio-inline">'+
			'<input type="radio" name="status" value="1" '+vm.getChecked(1, status)+'>可预定'+
			'</label>'+
			'<label class="radio-inline">'+
			  '<input type="radio" name="status" value="0" '+vm.getChecked(0, status)+'>停用'+
			'</label></div>';			
			layer.open({
				type: 1,
				shadeClose: true,
				shade: 0.3,
				content: html,
				btn: ['确定'],
				yes: function(index){
					var status = $('input[name="status"]:checked').val();
					var price = $('input[name="price"]').val();
					layer.close(index);
					  
					var appoint = vm.appoint;
					for (var i = 0; i < appoint.length; i++) {
						if(appoint[i].gymId == gymId){
							for (var j = 0; j < appoint[i].timeList.length; j++) {
								if(appoint[i].timeList[j].time == time){
									if(appoint[i].timeList[j].status == 1){
										if(status != 1){
											appoint[i].timeList[j].status = status;
											return;
										}
										alert('请先禁用场地!');
										return;
									}else{
										appoint[i].timeList[j].price = price;
									}
									appoint[i].timeList[j].status = status;
								}
							}
						}
					}
					vm.appoint = appoint;
					return;
				}
			});
		},
		saveStatus: function(){
			var appoint = vm.appoint;
			var gymAppoint = vm.gymAppoint;
			gymAppoint.json = JSON.stringify(appoint);
			$.ajax({
				type: "POST",
			    url: baseURL + "gymappoint/update",
                contentType: "application/json",
			    data: JSON.stringify(gymAppoint),
			    success: function(r){
			    	if(r.code === 0){
						alert('操作成功', function(index){
							
						});
					}else{
						alert(r.msg);
					}
				}
			});
		},
		add: function(){
			vm.show = 'add';
			vm.title = "新增";
			vm.category = {};
		},
		update: function (event) {
			var id = getSelectedVal("id");
			if(id == null){
				return ;
			}
			vm.show = 'add';
            vm.title = "修改";
            
            vm.getInfo(id)
		},
		saveOrUpdate: function (event) {
			if(vm.validator()){
				return;
			}
			var url = vm.category.id == null ? "gym/category/save" : "gym/category/update";
			$.ajax({
				type: "POST",
			    url: baseURL + url,
                contentType: "application/json",
			    data: JSON.stringify(vm.category),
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
			var ids = getSelectedVals("id");
			if(ids == null){
				return ;
			}
			
			confirm('确定要删除选中的记录？', function(){
				$.ajax({
					type: "POST",
				    url: baseURL + "gym/category/delete",
                    contentType: "application/json",
				    data: JSON.stringify(ids),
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
		getInfo: function(id){
			$.get(baseURL + "gym/category/info/"+id, function(r){
                vm.category = r.category;
            });
		},
		reload: function (event) {
			vm.show = 'list';
			vm.id="";
			$('#table').bootstrapTable('refresh',  {pageNumber: 1});
		},
		validator: function () {
            if(isBlank(vm.category.categoryName)){
                alert("请填写项目名称");
                return true;
            }
        }
	},
	created: function(){
		this.initDate()
	}
	
});