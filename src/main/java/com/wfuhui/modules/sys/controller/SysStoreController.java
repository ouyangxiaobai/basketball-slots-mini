package com.wfuhui.modules.sys.controller;

import com.wfuhui.common.utils.Query;
import com.wfuhui.common.utils.R;
import com.wfuhui.modules.sys.entity.SysStoreEntity;
import com.wfuhui.modules.sys.service.SysStoreService;

import org.apache.shiro.authz.annotation.RequiresPermissions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;




/**
 * 店铺表
 * 
 * @author lizhengle
 * @email 2803180149@qq.com
 * @date 2018-03-06 21:46:17
 */
@RestController
@RequestMapping("/sys/store")
public class SysStoreController{
	@Autowired
	private SysStoreService sysStoreService;
	
	/**
	 * 列表
	 */
	@RequestMapping("/list")
	public R list(@RequestParam Map<String, Object> params){
		//查询列表数据
        Query query = new Query(params);

		List<SysStoreEntity> sysStoreList = sysStoreService.queryList(query);
		int total = sysStoreService.queryTotal(query);
		
		
		return R.ok().put("rows", sysStoreList);
	}
	
	
	/**
	 * 信息
	 */
	@RequestMapping("/info/{id}")
	public R info(@PathVariable("id") Long id){
		SysStoreEntity sysStore = sysStoreService.queryObject(id);
		
		return R.ok().put("sysStore", sysStore);
	}
	
	/**
	 * 保存
	 */
	@RequestMapping("/save")
	public R save(@RequestBody SysStoreEntity sysStore){
		sysStoreService.save(sysStore);
		
		return R.ok();
	}
	
	@RequestMapping("/getByStoreId")
	public R getByStoreId() {
		SysStoreEntity store = sysStoreService.queryObject(1l);
		return R.ok().put("store", store);
	}
	
	/**
	 * 修改
	 */
	@RequestMapping("/update")
	public R update(@RequestBody SysStoreEntity sysStore){
		sysStoreService.update(sysStore);
		
		return R.ok();
	}
	
	/**
	 * 删除
	 */
	@RequestMapping("/delete")
	public R delete(@RequestBody Long[] ids){
		sysStoreService.deleteBatch(ids);
		
		return R.ok();
	}
	
}
