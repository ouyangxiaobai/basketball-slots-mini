package com.wfuhui.modules.sys.service.impl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.wfuhui.modules.sys.dao.SysStoreDao;
import com.wfuhui.modules.sys.entity.SysStoreEntity;
import com.wfuhui.modules.sys.service.SysStoreService;

import java.util.List;
import java.util.Map;



@Service("sysStoreService")
public class SysStoreServiceImpl implements SysStoreService {
	@Autowired
	private SysStoreDao sysStoreDao;
	
	@Override
	public SysStoreEntity queryObject(Long id){
		return sysStoreDao.queryObject(id);
	}
	
	@Override
	public List<SysStoreEntity> queryList(Map<String, Object> map){
		return sysStoreDao.queryList(map);
	}
	
	@Override
	public int queryTotal(Map<String, Object> map){
		return sysStoreDao.queryTotal(map);
	}
	
	@Override
	public void save(SysStoreEntity sysStore){
		sysStoreDao.save(sysStore);
	}
	
	@Override
	public void update(SysStoreEntity sysStore){
		sysStoreDao.update(sysStore);
	}
	
	@Override
	public void delete(Long id){
		sysStoreDao.delete(id);
	}
	
	@Override
	public void deleteBatch(Long[] ids){
		sysStoreDao.deleteBatch(ids);
	}
	
}
