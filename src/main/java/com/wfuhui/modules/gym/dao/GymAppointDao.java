package com.wfuhui.modules.gym.dao;

import java.util.Map;

import org.apache.ibatis.annotations.Mapper;

import com.wfuhui.modules.gym.entity.GymAppointEntity;
import com.wfuhui.modules.sys.dao.BaseDao;

/**
 * 项目预约
 * 
 * @author lizhengle
 * @email 2803180149@qq.com
 */
@Mapper
public interface GymAppointDao extends BaseDao<GymAppointEntity> {

	GymAppointEntity get(Map<String, Object> params);
	
}
