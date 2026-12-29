$(function () {
    
});

var vm = new Vue({
	el:'#rrapp',
	data:{
		showList: false,
		title: null,
		store: {}
	},
	methods: {
		query: function () {
			vm.reload();
		},
		add: function(){
			vm.showList = false;
			vm.title = "新增";
			vm.store = {};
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
		detail: function () {
			this.title = "修改";
			this.getInfoByStoreId();
		},
		saveOrUpdate: function (event) {
			var url = vm.store.id == null ? "sys/store/save" : "sys/store/update";
			//vm.store.profile = ue.getContent();
			$.ajax({
				type: "POST",
			    url: baseURL + url,
                contentType: "application/json",
			    data: JSON.stringify(vm.store),
			    success: function(r){
			    	if(r.code === 0){
						alert('操作成功', function(index){
							//vm.reload();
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
				    url: baseURL + "sys/store/delete",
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
		getInfoByStoreId: function(){
			$.get(baseURL + "sys/store/getByStoreId", function(r){
				if(r.store){
					vm.store = r.store;
					//ue.setContent(r.store.profile);
					var mk = new BMap.Marker({lng: r.store.longitude, lat: r.store.latitude});
					map.addOverlay(mk);
				}
            });
		},
		getInfo: function(id){
			$.get(baseURL + "sys/store/info/"+id, function(r){
				if(r.store){
					vm.store = r.store;
				}
            });
		},
		reload: function (event) {
			vm.showList = true;
			var page = $("#jqGrid").jqGrid('getGridParam','page');
			$("#jqGrid").jqGrid('setGridParam',{ 
                page:page
            }).trigger("reloadGrid");
		}
	}
});