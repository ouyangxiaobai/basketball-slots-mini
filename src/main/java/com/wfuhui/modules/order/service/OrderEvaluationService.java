package com.wfuhui.modules.order.service;

import java.util.List;
import java.util.Map;

import com.wfuhui.modules.order.entity.OrderEvaluationEntity;

/**
 * 订单评价
 * 
 * @author lzl
 * @email 1397593242@qq.com
 * @date 2017-12-10 12:28:52
 */
public interface OrderEvaluationService {
	
	OrderEvaluationEntity queryObject(Integer id);
	
	List<OrderEvaluationEntity> queryList(Map<String, Object> map);
	
	int queryTotal(Map<String, Object> map);
	
	void save(OrderEvaluationEntity evaluation);
	
	void update(OrderEvaluationEntity evaluation);
	
	void delete(Integer id);
	
	void deleteBatch(Integer[] ids);
}
