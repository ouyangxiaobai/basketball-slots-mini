package com.wfuhui.modules.gym.service;

import java.util.List;
import java.util.Map;

import com.wfuhui.modules.gym.entity.CategoryEntity;

/**
 * 分类
 * 
 * @author lzl
 * @email 2803180149@qq.com
 * @date 2017-07-14 13:43:12
 */
public interface CategoryService {
	
	CategoryEntity queryObject(Integer categoryId);
	
	List<CategoryEntity> queryList(Map<String, Object> map);
	
	int queryTotal(Map<String, Object> map);
	
	void save(CategoryEntity category);
	
	void update(CategoryEntity category);
	
	void delete(Integer categoryId);
	
	void deleteBatch(Integer[] categoryIds);

	List<CategoryEntity> queryAll();
}
