package com.wfuhui.modules.order.service;

import com.wfuhui.modules.order.entity.OrderCategoryEntity;

import java.util.List;
import java.util.Map;

/**
 * 订单项目
 * 
 * @author lizhengle
 * @email 2803180149@qq.com
 * @date 2018-08-21 01:12:01
 */
public interface OrderCategoryService {
	
	OrderCategoryEntity queryObject(Integer id);
	
	List<OrderCategoryEntity> queryList(Map<String, Object> map);
	
	int queryTotal(Map<String, Object> map);
	
	void save(OrderCategoryEntity orderCategory);
	
	void update(OrderCategoryEntity orderCategory);
	
	void delete(Integer id);
	
	void deleteBatch(Integer[] ids);
}
