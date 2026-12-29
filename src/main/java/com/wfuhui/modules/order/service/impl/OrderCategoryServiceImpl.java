package com.wfuhui.modules.order.service.impl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

import com.wfuhui.modules.order.dao.OrderCategoryDao;
import com.wfuhui.modules.order.entity.OrderCategoryEntity;
import com.wfuhui.modules.order.service.OrderCategoryService;



@Service("orderCategoryService")
public class OrderCategoryServiceImpl implements OrderCategoryService {
	@Autowired
	private OrderCategoryDao orderCategoryDao;
	
	@Override
	public OrderCategoryEntity queryObject(Integer id){
		return orderCategoryDao.queryObject(id);
	}
	
	@Override
	public List<OrderCategoryEntity> queryList(Map<String, Object> map){
		return orderCategoryDao.queryList(map);
	}
	
	@Override
	public int queryTotal(Map<String, Object> map){
		return orderCategoryDao.queryTotal(map);
	}
	
	@Override
	public void save(OrderCategoryEntity orderCategory){
		orderCategoryDao.save(orderCategory);
	}
	
	@Override
	public void update(OrderCategoryEntity orderCategory){
		orderCategoryDao.update(orderCategory);
	}
	
	@Override
	public void delete(Integer id){
		orderCategoryDao.delete(id);
	}
	
	@Override
	public void deleteBatch(Integer[] ids){
		orderCategoryDao.deleteBatch(ids);
	}
	
}
