package com.wfuhui.modules.order.service;

import com.wfuhui.modules.order.entity.OrderEntity;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

/**
 * 订单
 * 
 * @author lzl
 * @email 2803180149@qq.com
 */
public interface OrderService {
	
	OrderEntity queryObject(Integer orderId);
	
	List<OrderEntity> queryList(Map<String, Object> map);
	
	int queryTotal(Map<String, Object> map);
	
	void save(OrderEntity order);
	
	void update(OrderEntity order);
	
	void delete(Integer orderId);
	
	void deleteBatch(Integer[] orderIds);

	void createOrder(OrderEntity orderEntity);

	void updateByOrderNum(OrderEntity order);

	List<Map<String, String>> queryOrderCount(Long storeId);

	List<OrderEntity> queryAppointList(Map<String, Object> map);

	int sendGym(Integer orderId, String courierNum, Integer logisticsCompanyId, String logisticsCompanyName);

	OrderEntity queryByOrderNum(String orderNum);
	
	void updateByNum(OrderEntity order);
	
}
