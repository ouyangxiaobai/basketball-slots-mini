package com.wfuhui.modules.gym.service;

import com.wfuhui.modules.gym.entity.GymEntity;

import java.util.List;
import java.util.Map;

/**
 * 体育馆
 * 
 * @author lzl
 * @email 2803180149@qq.com
 * @date 2017-07-14 13:43:12
 */
public interface GymService {
	
	GymEntity queryObject(Integer gymId);
	
	List<GymEntity> queryList(Map<String, Object> map);
	
	int queryTotal(Map<String, Object> map);
	
	void save(GymEntity gym);

	void batchAdd(List<GymEntity> gym);
	
	void update(GymEntity gym);
	
	void delete(Integer gymId);
	
	void deleteBatch(Integer[] gymIds);
}
