package com.wfuhui.modules.order.dao;

import org.apache.ibatis.annotations.Mapper;

import com.wfuhui.modules.order.entity.OrderCategoryEntity;
import com.wfuhui.modules.sys.dao.BaseDao;

/**
 * 订单项目
 * 
 * @author lizhengle
 * @email 2803180149@qq.com
 * @date 2018-08-21 01:12:01
 */
@Mapper
public interface OrderCategoryDao extends BaseDao<OrderCategoryEntity> {

	OrderCategoryEntity queryByOrderId(Integer orderId);
	
}
