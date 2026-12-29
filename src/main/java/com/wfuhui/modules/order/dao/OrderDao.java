package com.wfuhui.modules.order.dao;

import java.util.List;
import java.util.Map;

import org.apache.ibatis.annotations.Mapper;

import com.wfuhui.modules.order.entity.OrderEntity;
import com.wfuhui.modules.sys.dao.BaseDao;

/**
 * 订单
 * 
 * @author lzl
 * @email 2803180149@qq.com
 */
@Mapper
public interface OrderDao extends BaseDao<OrderEntity> {

	void updateByOrderNum(OrderEntity order);

	/**
	 * 查询近7天已完成订单数
	 * @param storeId
	 * @return
	 */
	List<Map<String, String>> queryOrderCount(Long storeId);

	List<OrderEntity> queryAppointList(Map<String, Object> map);

	OrderEntity queryByOrderNum(String orderNum);

	void updateByOrderTypes(Map<String, Object> map);

	void updateOccupy(Map<String, Object> map);
	
	/**
	 * 查询待付款订单
	 * @param map
	 * @return
	 */
	List<OrderEntity> queryTimber(Map<String, Object> map);

}
