package com.wfuhui.modules.gym.service.impl;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.wfuhui.modules.gym.dao.CategoryDao;
import com.wfuhui.modules.gym.entity.CategoryEntity;
import com.wfuhui.modules.gym.service.CategoryService;



@Service("categoryService")
public class CategoryServiceImpl implements CategoryService {
	@Autowired
	private CategoryDao categoryDao;
	
	@Override
	public CategoryEntity queryObject(Integer categoryId){
		return categoryDao.queryObject(categoryId);
	}
	
	@Override
	public List<CategoryEntity> queryList(Map<String, Object> map){
		return categoryDao.queryList(map);
	}
	
	@Override
	public int queryTotal(Map<String, Object> map){
		return categoryDao.queryTotal(map);
	}
	
	@Override
	public void save(CategoryEntity category){
		categoryDao.save(category);
	}
	
	@Override
	public void update(CategoryEntity category){
		categoryDao.update(category);
	}
	
	@Override
	public void delete(Integer categoryId){
		categoryDao.delete(categoryId);
	}
	
	@Override
	public void deleteBatch(Integer[] categoryIds){
		categoryDao.deleteBatch(categoryIds);
	}

	@Override
	public List<CategoryEntity> queryAll() {
		return categoryDao.queryAll();
	}
	
}
