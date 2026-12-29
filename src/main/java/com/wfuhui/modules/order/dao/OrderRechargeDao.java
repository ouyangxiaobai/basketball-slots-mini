package com.wfuhui.modules.order.dao;

import org.apache.ibatis.annotations.Mapper;

import com.wfuhui.modules.order.entity.OrderRechargeEntity;
import com.wfuhui.modules.sys.dao.BaseDao;

/**
 * 订单充值
 * 
 * @author lizhengle
 * @email 2803180149@qq.com
 * @date 2018-09-23 23:59:27
 */
@Mapper
public interface OrderRechargeDao extends BaseDao<OrderRechargeEntity> {

	OrderRechargeEntity queryByOrderId(Integer orderId);
	
}
