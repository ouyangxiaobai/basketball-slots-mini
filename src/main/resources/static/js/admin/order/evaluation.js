$(function () {
	var columns = [			
		   			{ checkbox: true, align: 'center' },
					{ title: '头像', field: 'userInfo.avatarUrl', width: 66, 
						formatter: function (value, options, row) {
							return '<img width="50px" height="50px" src="'+value+'" />';
						}	
					},
					{ title: '昵称', field: 'userInfo.nickName' }, 	
					{ title: '项目', field: 'goodsCategory.categoryName' },
					{ title: '评价内容', field: 'content' }, 	
					{ title: 'star', field: 'star', formatter: function(value, options, row){
						//return '<input name="star" value="'+(value/2)+'" type="text" class="rating" data-min=0 data-max=5 data-step=0.5 data-size="xs" title="">';
						return '<div name="star" data-score="'+(value/2)+'"></div>';
					} }, 	
					{ title: '评价时间', field: 'createTime' }
		        ]
		
		$("#table").bootstrapTable({
	        url: baseURL + 'order/evaluation/list',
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
		        	limit: params.limit
	        	}
	        }
	    }).on('load-success.bs.table',function(data){
	        console.log("load success");
	        /*var $inp = $('input[name="star"]');

            $inp.rating({
                min: 0,
                max: 5,
                step: 0.5,
                size: 'xs',
                showClear: false
            });*/
	        
	        $('div[name="star"]').raty({
	        	starHalf: "../../plugins/raty/images/star-half.png",
	        	starOff: "../../plugins/raty/images/star-off.png",
	        	starOn: "../../plugins/raty/images/star-on.png"
	        });
	    });
});

var vm = new Vue({
	el:'#rrapp',
	data:{
		showList: true,
		title: null,
		evaluation: {}
	},
	methods: {
		query: function () {
			vm.reload();
		},
		add: function(){
			vm.showList = false;
			vm.title = "新增";
			vm.evaluation = {};
		},
		update: function (event) {
			var id = getSelectedRow();
			if(id == null){
				return ;
			}
			vm.showList = false;
            vm.title = "修改";
            
            vm.getInfo(id)
		},
		saveOrUpdate: function (event) {
			var url = vm.evaluation.id == null ? "order/evaluation/save" : "order/evaluation/update";
			$.ajax({
				type: "POST",
			    url: baseURL + url,
                contentType: "application/json",
			    data: JSON.stringify(vm.evaluation),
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
			var ids = getSelectedRows();
			if(ids == null){
				return ;
			}
			
			confirm('确定要删除选中的记录？', function(){
				$.ajax({
					type: "POST",
				    url: baseURL + "order/evaluation/delete",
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
			$.get(baseURL + "order/evaluation/info/"+id, function(r){
                vm.evaluation = r.evaluation;
            });
		},
		reload: function (event) {
			vm.showList = true;
			$('#table').bootstrapTable('refresh',  {pageNumber: 1})
		}
	}
});