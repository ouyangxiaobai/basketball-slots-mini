package com.wfuhui.modules.gym.service;

import com.wfuhui.modules.gym.entity.GymAppointEntity;

import java.util.List;
import java.util.Map;

/**
 * 项目预约
 * 
 * @author lizhengle
 * @email 2803180149@qq.com
 * @date 2018-09-15 23:36:46
 */
public interface GymAppointService {
	
	GymAppointEntity queryObject(Integer id);
	
	List<GymAppointEntity> queryList(Map<String, Object> map);
	
	int queryTotal(Map<String, Object> map);
	
	void save(GymAppointEntity gymAppoint);
	
	void update(GymAppointEntity gymAppoint);
	
	void delete(Integer id);
	
	void deleteBatch(Integer[] ids);

	GymAppointEntity get(Map<String, Object> params);
}
