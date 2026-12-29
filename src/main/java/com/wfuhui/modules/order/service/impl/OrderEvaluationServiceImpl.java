package com.wfuhui.modules.order.service.impl;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.wfuhui.modules.order.dao.OrderEvaluationDao;
import com.wfuhui.modules.order.dao.OrderDao;
import com.wfuhui.modules.order.entity.OrderEvaluationEntity;
import com.wfuhui.modules.order.entity.OrderEntity;
import com.wfuhui.modules.order.service.OrderEvaluationService;



@Service("evaluationService")
public class OrderEvaluationServiceImpl implements OrderEvaluationService {
	@Autowired
	private OrderEvaluationDao evaluationDao;
	@Autowired
	private OrderDao orderDao;
	
	@Override
	public OrderEvaluationEntity queryObject(Integer id){
		return evaluationDao.queryObject(id);
	}
	
	@Override
	public List<OrderEvaluationEntity> queryList(Map<String, Object> map){
		return evaluationDao.queryList(map);
	}
	
	@Override
	public int queryTotal(Map<String, Object> map){
		return evaluationDao.queryTotal(map);
	}
	
	@Override
	public void save(OrderEvaluationEntity evaluation){
		evaluationDao.save(evaluation);
//		OrderEntity order = new OrderEntity();
//		order.setOrderId(evaluation.getOrderId());
//		order.setOrderStatus(4);
//		orderDao.update(order);
	}
	
	@Override
	public void update(OrderEvaluationEntity evaluation){
		evaluationDao.update(evaluation);
	}
	
	@Override
	public void delete(Integer id){
		evaluationDao.delete(id);
	}
	
	@Override
	public void deleteBatch(Integer[] ids){
		evaluationDao.deleteBatch(ids);
	}
	
}
