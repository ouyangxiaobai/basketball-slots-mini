$(function () {
	var columns = [
       	{ checkbox: true, align: 'center' },
		// { title: '图片', field: 'picUrl', width: 116, formatter: function(value, row, index){
		// 	return value ? '<img width="100px" src="'+value+'"></img>' : '';
		// }},
		{ title: '场地名称', field: 'gymName' },
		{ title: '项目', field: 'category.categoryName' },
		{ title: '1小时价格', field: 'price' },
		{ title: '场馆状态', field: 'status', formatter: function(value, row, index){
			var txt = '';
			if (value == 1) {
				txt = '<span class="label label-success">正常</span>';
			} else if(value == 0) {
				txt = '<span class="label label-warning">禁用</span>';
			}
			return txt;
		}},
		{ title: '排序', field: 'sort' },
		{ title: '创建时间', field: 'createTime' },
        { title: '操作', field: '', formatter: function(value, row, index){
			return '<a href="javascript:void(0)" onClick="vm.statusDetail('+row.id+')">查看状态</a>';
		}}
    ];
	
	$("#table").bootstrapTable({
        url: baseURL + 'gym/list',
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
        		gymType: 1,
	        	page: params.offset / 10 + 1,
	        	limit: params.limit,
	        	gymName: vm.q.gymName,
	        	categoryId: vm.q.categoryId
        	}
        }
   });
});

var vm = new Vue({
	el:'#rrapp',
	data:{
		showSection: 'list', // list | addGym | addCard
		title: null,
		gym: {
			gymPicList: [],
			gymType: 1,
			status: 1 // 上架
		},
		gymAppoint: {
			gymPicList: [],
			gymType: 2,
			status: 1 // 上架
		},
		gymCard: {
			gymType: 3,
			status: 1 // 上架
		},
		categoryList: [],
		q:{
			gymName: "",
			gymType: "",
			categoryId: ""
		},
		gymType: 1
	},
	methods: {
		query: function () {
			vm.reload();
		},
		add: function(){
			vm.showSection = 'addGym';
			$("#gymTabs li").css("display", "block");
			vm.title = "新增";
			vm.gym = {
				gymPicList: [],
				categoryId: "",
				gymType: 1,
				status: 1 // 上架
			};
			
			vm.gymAppoint = {
					gymPicList: [],
					categoryId: "",
					gymType: 2,
					status: 1 // 上架
				};
			
			vm.gymCard = {
					categoryId: "",
					gymType: 3,
					status: 1 // 上架
				};
			
			
		},
        statusDetail: function(id) {
            var showModal = function(rows){
            	var alreadyList = rows.map(function(v){
					return ""+v.appointDate+v.appointHour;
				})

                var dateList = [];
            	for (var i=0;i<=6;i++){
                    dateList.push(moment().add('days', i));
                }

                var startTime = 9;
                var endTime = 22;

                var titleHtml = dateList.map(function(v){
                	return '<td style="width:100px;text-align:center;padding-top:4px;padding-bottom:4px">'+v.format('dddd')+'<br>'+v.format('MMMDo')+'</td>'
				}).join('')

				var cells = '';
				for (var j=startTime;j<=endTime;j++) {
                    cells += '<tr><td style="width:100px;text-align:center;padding-top:4px;padding-bottom:4px">'+j+':00 ~ '+(j+1)+':00</td>'
                    cells += dateList.map(function (v) {return alreadyList.indexOf(''+v.format('YYYY-MM-DD')+j)!=-1?'<td>已定</td>':'<td style="text-align:center;">--</td>';}).join('');
					cells += '</tr>';
				}

                var html = [];
                html.push('<div style="padding:10px">')
                html.push('<table class="status-detail-table">')
                html.push('<tr><td></td>'+titleHtml+'</tr>')
                html.push(cells);
                html.push('</table>');
                html.push('</div>');

                layer.open({
                    type: 1,
                    shade: false,
                    content: html.join(''),
                    btn: ['关闭'],
					maxWidth: 800,
                    yes: function(index){
                        layer.close(index);
                    }
                });
            }

            $.ajax({
                type: "POST",
                url: baseURL + "order/gymList",
                data: 'id='+ id+'&afterDays=true',
                success: function(r){
                    if(r.code == 0){
                        showModal(r.rows)
                    }else{
                        alert(r.msg);
                    }
                }
            });
		},
        addCard: function(){
            vm.showSection = 'addCard';
            vm.title = "新增会员卡";
            vm.gym = {
                gymPicList: [],
                categoryId : "",
                gymType: 3,
				num: 0,
                status: 1 // 上架
            };
        },
		update: function (event) {
			$("#gymTabs li").css("display", "block");
			var id = getSelectedVal("id");
			if(id == null){
				return ;
			}
            vm.title = "修改";
            vm.gym = {
    			gymPicList: []
    		};
            vm.showSection = 'addGym';
            vm.getInfo(id);
		},
		saveOrUpdate: function (event) {
			if(vm.validator()){
				return;
			}
			var url = vm.gym.id == null ? "gym/save" : "gym/update";
            // vm.gym.describe = ue.getContent();
            // vm.gym.picUrl = vm.gym.gymPicList[0].picUrl;

			$.ajax({
				type: "POST",
			    url: baseURL + url,
                contentType: "application/json",
			    data: JSON.stringify(vm.gym),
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
		saveOrUpdateAppoint: function (event) {
			if(vm.validatorAppoint()){
				return;
			}
			var url = vm.gymAppoint.id == null ? "gym/save" : "gym/update";
            vm.gymAppoint.describe = ueAppoint.getContent();
            vm.gymAppoint.picUrl = vm.gymAppoint.gymPicList[0].picUrl;

			$.ajax({
				type: "POST",
			    url: baseURL + url,
                contentType: "application/json",
			    data: JSON.stringify(vm.gymAppoint),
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
		saveOrUpdateCard: function (event) {
			if(vm.validatorCard()){
				return;
			}
			var url = vm.gymCard.id == null ? "gym/save" : "gym/update";

			$.ajax({
				type: "POST",
			    url: baseURL + url,
                contentType: "application/json",
			    data: JSON.stringify(vm.gymCard),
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
				    url: baseURL + "gym/delete",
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
			$.get(baseURL + "gym/info/"+id, function(r){
                if (r.gym.gymType == 1) {
                	vm.gym = r.gym;
                	// ue.setContent(r.gym.describe);
				} else if(r.gym.gymType == 2){
                    vm.gymAppoint = r.gym;
                	ueAppoint.setContent(r.gym.describe);
				} else if(r.gym.gymType == 3){
                    vm.gymCard = r.gym;
				}
            });
		},
		getCategoryList: function(){
			$.get(baseURL + "gym/category/getAll", function(r){
				vm.categoryList = r.categoryList;
			});
		},
		reload: function (event) {
			vm.showSection = 'list';
			$('#table').bootstrapTable('refresh',  {pageNumber: 1})
		},
		validator: function () {
			// if(vm.gym.gymPicList.length == 0){
			// 	alert("请选择商品图片");
			// 	return true;
			// }

            if(isBlank(vm.gym.gymName)){
                alert("请填写场地名称");
                return true;
            }

        	if(isBlank(vm.gym.price)){
                alert("请填写价格");
                return true;
            }
        	
        	if(vm.gym.price <= 0){
                alert("价格必须大于0元");
                return true;
            }
        },
        validatorAppoint: function () {
			if(vm.gymAppoint.gymPicList.length == 0){
				alert("请选择商品图片");
				return true;
			}

            if(isBlank(vm.gymAppoint.gymName)){
                alert("请填写商品名称");
                return true;
            }

        },
        validatorCard: function () {
            if(isBlank(vm.gymCard.gymName)){
                alert("请填写商品名称");
                return true;
            }

        	if(isBlank(vm.gymCard.price)){
                alert("请填写价格");
                return true;
            }

            if(isBlank(vm.gymCard.num)){
                alert("请填写次数");
                return true;
            }
        }
	},
	created: function(){
		this.getCategoryList();
	}
});