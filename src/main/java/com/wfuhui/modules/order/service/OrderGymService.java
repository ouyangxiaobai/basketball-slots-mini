package com.wfuhui.modules.order.service;

import com.wfuhui.modules.order.entity.OrderGymEntity;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 
 * 
 * @author lzl
 * @email 2803180149@qq.com
 * @date 2017-07-14 13:43:11
 */
public interface OrderGymService {
	
	OrderGymEntity queryObject(Integer id);
	
	List<OrderGymEntity> queryList(Map<String, Object> map);
	
	int queryTotal(Map<String, Object> map);
	
	void save(OrderGymEntity orderGym);
	
	void update(OrderGymEntity orderGym);
	
	void delete(Integer id);
	
	void deleteBatch(Integer[] ids);

	OrderGymEntity queryByTime(OrderGymEntity orderGym);

	List<OrderGymEntity> queryReserved(Map<String, Object> params);

	OrderGymEntity queryByHour(Map<String, Object> params);

}
