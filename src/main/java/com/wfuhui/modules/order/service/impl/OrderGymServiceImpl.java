package com.wfuhui.modules.order.service.impl;

import com.wfuhui.modules.order.dao.OrderGymDao;
import com.wfuhui.modules.order.entity.OrderGymEntity;
import com.wfuhui.modules.order.service.OrderGymService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;



@Service("orderGymService")
public class OrderGymServiceImpl implements OrderGymService {
	@Autowired
	private OrderGymDao orderGymDao;
	
	@Override
	public OrderGymEntity queryObject(Integer id){
		return orderGymDao.queryObject(id);
	}
	
	@Override
	public List<OrderGymEntity> queryList(Map<String, Object> map){
		return orderGymDao.queryList(map);
	}
	
	@Override
	public int queryTotal(Map<String, Object> map){
		return orderGymDao.queryTotal(map);
	}
	
	@Override
	public void save(OrderGymEntity orderGym){
		orderGymDao.save(orderGym);
	}
	
	@Override
	public void update(OrderGymEntity orderGym){
		orderGymDao.update(orderGym);
	}
	
	@Override
	public void delete(Integer id){
		orderGymDao.delete(id);
	}
	
	@Override
	public void deleteBatch(Integer[] ids){
		orderGymDao.deleteBatch(ids);
	}

	@Override
	public OrderGymEntity queryByTime(OrderGymEntity orderGym) {
		return orderGymDao.queryByTime(orderGym);
	}

	@Override
	public List<OrderGymEntity> queryReserved(Map<String, Object> params) {
		return orderGymDao.queryReserved(params);
	}

	@Override
	public OrderGymEntity queryByHour(Map<String, Object> params) {
		return orderGymDao.queryByHour(params);
	}

}
