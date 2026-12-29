package com.wfuhui.modules.order.service.impl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

import com.wfuhui.modules.order.dao.OrderRechargeDao;
import com.wfuhui.modules.order.entity.OrderRechargeEntity;
import com.wfuhui.modules.order.service.OrderRechargeService;



@Service("orderRechargeService")
public class OrderRechargeServiceImpl implements OrderRechargeService {
	@Autowired
	private OrderRechargeDao orderRechargeDao;
	
	@Override
	public OrderRechargeEntity queryObject(Integer id){
		return orderRechargeDao.queryObject(id);
	}
	
	@Override
	public List<OrderRechargeEntity> queryList(Map<String, Object> map){
		return orderRechargeDao.queryList(map);
	}
	
	@Override
	public int queryTotal(Map<String, Object> map){
		return orderRechargeDao.queryTotal(map);
	}
	
	@Override
	public void save(OrderRechargeEntity orderRecharge){
		orderRechargeDao.save(orderRecharge);
	}
	
	@Override
	public void update(OrderRechargeEntity orderRecharge){
		orderRechargeDao.update(orderRecharge);
	}
	
	@Override
	public void delete(Integer id){
		orderRechargeDao.delete(id);
	}
	
	@Override
	public void deleteBatch(Integer[] ids){
		orderRechargeDao.deleteBatch(ids);
	}
	
}
