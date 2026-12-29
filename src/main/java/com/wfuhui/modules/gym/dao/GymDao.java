package com.wfuhui.modules.gym.dao;

import org.apache.ibatis.annotations.Mapper;

import com.wfuhui.modules.gym.entity.GymEntity;
import com.wfuhui.modules.sys.dao.BaseDao;

/**
 * 体育馆
 * 
 * @author lzl
 * @email 2803180149@qq.com
 */
@Mapper
public interface GymDao extends BaseDao<GymEntity> {
	
}
