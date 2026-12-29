package com.wfuhui.modules.sys.service;


import java.util.List;
import java.util.Map;

import com.wfuhui.modules.sys.entity.SysStoreEntity;

/**
 * 店铺表
 * 
 * @author lizhengle
 * @email 2803180149@qq.com
 */
public interface SysStoreService {
	
	SysStoreEntity queryObject(Long id);
	
	List<SysStoreEntity> queryList(Map<String, Object> map);
	
	int queryTotal(Map<String, Object> map);
	
	void save(SysStoreEntity sysStore);
	
	void update(SysStoreEntity sysStore);
	
	void delete(Long id);
	
	void deleteBatch(Long[] ids);
}
