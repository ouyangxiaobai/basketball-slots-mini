package com.wfuhui.modules.order.dao;

import org.apache.ibatis.annotations.Mapper;

import com.wfuhui.modules.order.entity.OrderEvaluationEntity;
import com.wfuhui.modules.sys.dao.BaseDao;

/**
 * 订单评价
 * 
 * @author lzl
 * @email 1397593242@qq.com
 * @date 2017-12-10 12:28:52
 */
@Mapper
public interface OrderEvaluationDao extends BaseDao<OrderEvaluationEntity> {
	
}
