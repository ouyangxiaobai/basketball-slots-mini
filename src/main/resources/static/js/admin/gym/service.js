$(function () {
	var columns = [
       	{ checkbox: true, align: 'center' },
		{ title: '图片', field: 'picUrl', width: 116, formatter: function(value, row, index){
			return value ? '<img width="100px" src="'+value+'"></img>' : '';
		}},
		{ title: '服务名称', field: 'gymName' }, 			
		{ title: '分类', field: 'goodsCategory.categoryName' },
		{ title: '价格', field: 'price' },
		{ title: '上架状态', field: 'status', formatter: function(value, row, index){
			return value == 1 ? '<span class="label label-success">上架</span>' : '<span class="label label-warning">下架</span>';
		}},
		{ title: '创建时间', field: 'createTime' }
    ];
	
	$("#table").bootstrapTable({
        url: baseURL + 'goods/list',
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
        		goodsType: 2,
	        	page: params.offset / 10 + 1,
	        	limit: params.limit
        	}
        }
   });
	
});

var vm = new Vue({
	el:'#rrapp',
	data:{
		showSection: 'list', // list | addGoods | addCard
		title: null,
		goods: {
			goodsPicList: [],
			goodsType: 1,
			status: 1 // 上架
		},
		goodsAppoint: {
			goodsPicList: [],
			goodsType: 2,
			status: 1 // 上架
		},
		goodsCard: {
			goodsType: 3,
			status: 1 // 上架
		},
		categoryList: [],
		q:{
			gymName: "",
			goodsType: ""
		},
		goodsType: 2
	},
	methods: {
		query: function () {
			vm.reload();
		},
		add: function(){
			vm.showSection = 'addGoods';
			$("#goodsTabs li").css("display", "block");
			vm.title = "新增";
			vm.goods = {
				goodsPicList: [],
				categoryId: "",
				goodsType: 1,
				status: 1 // 上架
			};
			
			vm.goodsAppoint = {
					goodsPicList: [],
					categoryId: "",
					goodsType: 2,
					status: 1 // 上架
				};
			
			vm.goodsCard = {
					categoryId: "",
					goodsType: 3,
					status: 1 // 上架
				};
			
			this.getCategoryList();
		},
        addCard: function(){
            vm.showSection = 'addCard';
            vm.title = "新增会员卡";
            vm.goods = {
                goodsPicList: [],
                categoryId : "",
                goodsType: 3,
				num: 0,
                status: 1 // 上架
            };
        },
		update: function (event) {
			$("#goodsTabs li").css("display", "block");
			var goodsId = getSelectedVal("goodsId");
			if(goodsId == null){
				return ;
			}
            vm.title = "修改";
            vm.goods = {
    			goodsPicList: []
    		};
            vm.showSection = 'addGoods';
            vm.getInfo(goodsId);
            this.getCategoryList();
		},
		saveOrUpdate: function (event) {
			if(vm.validator()){
				return;
			}
			var url = vm.goods.goodsId == null ? "goods/save" : "goods/update";
            vm.goods.describe = ue.getContent();
            vm.goods.picUrl = vm.goods.goodsPicList[0].picUrl;

			$.ajax({
				type: "POST",
			    url: baseURL + url,
                contentType: "application/json",
			    data: JSON.stringify(vm.goods),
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
			var url = vm.goodsAppoint.goodsId == null ? "goods/save" : "goods/update";
            vm.goodsAppoint.describe = ueAppoint.getContent();
            vm.goodsAppoint.picUrl = vm.goodsAppoint.goodsPicList[0].picUrl;

			$.ajax({
				type: "POST",
			    url: baseURL + url,
                contentType: "application/json",
			    data: JSON.stringify(vm.goodsAppoint),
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
			var url = vm.goodsCard.goodsId == null ? "goods/save" : "goods/update";

			$.ajax({
				type: "POST",
			    url: baseURL + url,
                contentType: "application/json",
			    data: JSON.stringify(vm.goodsCard),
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
			var goodsIds = getSelectedVals("goodsId");
			if(goodsIds == null){
				return ;
			}
			
			confirm('确定要删除选中的记录？', function(){
				$.ajax({
					type: "POST",
				    url: baseURL + "goods/delete",
                    contentType: "application/json",
				    data: JSON.stringify(goodsIds),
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
		getInfo: function(goodsId){
			$.get(baseURL + "goods/info/"+goodsId, function(r){
                if (r.goods.goodsType == 1) {
                	vm.goods = r.goods;
                	ue.setContent(r.goods.describe);
				} else if(r.goods.goodsType == 2){
                    vm.goodsAppoint = r.goods;
                	ueAppoint.setContent(r.goods.describe);
				} else if(r.goods.goodsType == 3){
                    vm.goodsCard = r.goods;
				}
            });
		},
		getCategoryList: function(){
			$.get(baseURL + "goods/category/getAll", function(r){
				vm.categoryList = r.categoryList;
			});
		},
		reload: function (event) {
			vm.showSection = 'list';
			$('#table').bootstrapTable('refresh',  {pageNumber: 1, query: {goodsType: vm.goodsType, gymName: vm.q.gymName}})
		},
		validator: function () {
			if(vm.goods.goodsPicList.length == 0){
				alert("请选择服务图片");
				return true;
			}

            if(isBlank(vm.goods.gymName)){
                alert("请填写服务名称");
                return true;
            }

        	if(isBlank(vm.goods.price)){
                alert("请填写价格");
                return true;
            }
        },
        validatorAppoint: function () {
			if(vm.goodsAppoint.goodsPicList.length == 0){
				alert("请选择服务图片");
				return true;
			}

            if(isBlank(vm.goodsAppoint.gymName)){
                alert("请填写服务名称");
                return true;
            }

        },
        validatorCard: function () {
            if(isBlank(vm.goodsCard.gymName)){
                alert("请填写服务名称");
                return true;
            }

        	if(isBlank(vm.goodsCard.price)){
                alert("请填写价格");
                return true;
            }

            if(isBlank(vm.goodsCard.num)){
                alert("请填写次数");
                return true;
            }
        }
	}
});