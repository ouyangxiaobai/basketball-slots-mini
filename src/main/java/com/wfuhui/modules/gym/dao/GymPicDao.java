package com.wfuhui.modules.gym.dao;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;

import com.wfuhui.modules.gym.entity.GymPicEntity;
import com.wfuhui.modules.sys.dao.BaseDao;

/**
 * 体育馆图片
 * 
 * @author lzl
 * @email 2803180149@qq.com
 */
@Mapper
public interface GymPicDao extends BaseDao<GymPicEntity> {

	GymPicEntity queryOneByGymId(Integer gymId);

	List<GymPicEntity> queryByGymId(Integer gymId);

	void deleteByGymId(Integer gymId);
	
}
