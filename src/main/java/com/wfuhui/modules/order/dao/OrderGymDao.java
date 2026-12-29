package com.wfuhui.modules.order.dao;

import java.util.List;
import java.util.Map;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import com.wfuhui.modules.order.entity.OrderGymEntity;
import com.wfuhui.modules.sys.dao.BaseDao;

/**
 * 
 * 
 * @author lzl
 * @email 2803180149@qq.com
 */
@Mapper
public interface OrderGymDao extends BaseDao<OrderGymEntity> {

	OrderGymEntity queryByTime(OrderGymEntity orderGym);

	List<OrderGymEntity> queryReserved(Map<String, Object> params);

	List<OrderGymEntity> queryByOrderNum(String orderNum);

	OrderGymEntity queryByHour(Map<String, Object> params);

}
