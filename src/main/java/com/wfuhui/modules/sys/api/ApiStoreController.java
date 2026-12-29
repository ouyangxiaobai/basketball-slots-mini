package com.wfuhui.modules.sys.api;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.wfuhui.common.annotation.AuthIgnore;
import com.wfuhui.common.utils.R;
import com.wfuhui.modules.sys.entity.SysStoreEntity;
import com.wfuhui.modules.sys.service.SysStoreService;

@RestController
@RequestMapping("/api/store")
public class ApiStoreController {
	
	@Autowired
	private SysStoreService sysStoreService;

	/**
	 * 店铺信息
	 */
	@AuthIgnore
	@RequestMapping("/info/{id}")
	public R info(@PathVariable("id") Long id){
		SysStoreEntity store = sysStoreService.queryObject(id);
		
		return R.ok().put("store", store);
	}
}
