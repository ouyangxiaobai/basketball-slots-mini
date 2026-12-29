package com.wfuhui.modules.order.service;

import com.wfuhui.modules.order.entity.OrderRechargeEntity;

import java.util.List;
import java.util.Map;

/**
 * 订单充值
 * 
 * @author lizhengle
 * @email 2803180149@qq.com
 * @date 2018-09-23 23:59:27
 */
public interface OrderRechargeService {
	
	OrderRechargeEntity queryObject(Integer id);
	
	List<OrderRechargeEntity> queryList(Map<String, Object> map);
	
	int queryTotal(Map<String, Object> map);
	
	void save(OrderRechargeEntity orderRecharge);
	
	void update(OrderRechargeEntity orderRecharge);
	
	void delete(Integer id);
	
	void deleteBatch(Integer[] ids);
}
