package com.wfuhui.modules.gym.dao;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;

import com.wfuhui.modules.gym.entity.CategoryEntity;
import com.wfuhui.modules.sys.dao.BaseDao;

/**
 * 分类
 * 
 * @author lzl
 * @email 2803180149@qq.com
 * @date 2017-07-14 13:43:12
 */
@Mapper
public interface CategoryDao extends BaseDao<CategoryEntity> {

	List<CategoryEntity> queryAll();
	
}
