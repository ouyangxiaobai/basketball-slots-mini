package com.wfuhui.modules.order.api;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import com.wfuhui.modules.order.entity.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestAttribute;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.wfuhui.common.annotation.Login;
import com.wfuhui.common.utils.R;
import com.wfuhui.modules.gym.entity.GymEntity;
import com.wfuhui.modules.gym.service.GymService;
import com.wfuhui.modules.order.service.OrderGymService;
import com.wfuhui.modules.order.service.OrderService;

@RestController
@RequestMapping("/api/order")
public class ApiOrderController {
	
	@Autowired
	private OrderService orderService;
	
	@Autowired
	private OrderGymService orderGymService;
	
	@Autowired
	private GymService gymService;
	
	@Value("${fileupload.filepath}")
	String filePath;
	
	@Value("${fileupload.server}")
	String serverUrl;
	
	private boolean checkOrderIn(String orderNum, int enter, int timeIn) {
		return true;
	}
	
	private boolean checkOrderOut(String orderNum, int enter, int timeOut) {
		return true;
	}
	
    @GetMapping("getOrderList")
    public R getOrderList(@RequestAttribute("userId") Integer userId, @RequestParam Map<String, Object> params){
		if(params.get("statuses") != null) {
			params.put("statuses", params.get("statuses").toString().split(","));
		}
		if(params.get("types") != null) {
			params.put("types", params.get("types").toString().split(","));
		}
    	params.put("memberId", userId);
    	List<OrderEntity> orderList = orderService.queryList(params);
        return R.ok().put("orderList", orderList);
    }

    @GetMapping("appointlist")
    public R appointlist(@RequestAttribute("userId") Integer userId, @RequestParam Map<String, Object> params){
    	params.put("memberId", userId);
    	List<OrderEntity> orderList = orderService.queryAppointList(params);
        return R.ok().put("orderList", orderList);
    }
    
    @PostMapping("createOrder")
    public R createOrder(@RequestAttribute("userId") Integer userId, @RequestBody OrderEntity orderEntity){
    	orderEntity.setMemberId(userId);
    	orderEntity.setCreateTime(new Date());
    	orderEntity.setOrderStatus(2);
    	orderService.createOrder(orderEntity);
    	return R.ok().put("orderNum", orderEntity.getOrderNum()).put("totalAmount", orderEntity.getTotalAmount());
    }
	
	@Login
    @GetMapping("orderDetail")
    public R getOrderDetail(Integer id) {
    	OrderEntity order = orderService.queryObject(id);
    	if(order.getOrderType() == 1) { //预定
    		
    	}else if(order.getOrderType() == 2){
        	long begin = order.getCreateTime().getTime();
        	long end = new Date().getTime();
        	BigDecimal hour = new BigDecimal(end - begin).divide(new BigDecimal(60 * 60 * 1000), RoundingMode.HALF_UP);
        	if(hour.intValue() == 0) {
        		hour = new BigDecimal(1);
        	}
        	order.setTotalAmount(hour.multiply(order.getOrderCategory().getPrice()));
    	}
    	return R.ok().put("order", order);
    }
    
    @Login
    @GetMapping("cancelOrder")
    public R cancelOrder(Integer id) {
    	OrderEntity order = new OrderEntity();
    	order.setOrderStatus(0);
    	order.setOrderId(id);
    	orderService.update(order);
    	return R.ok();
    }
    
    @Login
    @GetMapping("refundOrder")
    public R refundOrder(Integer id) {
    	OrderEntity order = new OrderEntity();
    	order.setOrderStatus(5);
    	order.setOrderId(id);
    	orderService.update(order);
    	return R.ok();
    }
    
    @Login
    @GetMapping("confirmOrder")
    public R confirmOrder(Integer orderId) {
    	OrderEntity order = new OrderEntity();
    	order.setOrderStatus(4);
    	order.setOrderId(orderId);
    	orderService.update(order);
    	return R.ok();
    }
    
    @Login
    @GetMapping("getNotice")
    public R getNotice(@RequestAttribute("userId") Integer userId, @RequestParam Map<String, Object> params){
    	params.put("memberId", userId);
    	List<OrderEntity> orderList = orderService.queryList(params);
    	if(orderList != null && orderList.size() > 0){
    		OrderEntity order = orderList.get(0);
    		List<OrderGymEntity> orderGymList = order.getOrderGymList();
    		if(orderGymList.size() > 0) {
    			int hour = Calendar.getInstance().get(Calendar.HOUR_OF_DAY);
    			for (OrderGymEntity orderGym : orderGymList) {
    				if(orderGym.getAppointHour() - 1 == hour) {
    					Map<String, Object> notice = new HashMap<String, Object>();
    	        		notice.put("categoryName", order.getOrderCategory().getCategoryName());
    	        		notice.put("gymName", orderGym.getGymName());
    	        		notice.put("appointHour", orderGym.getAppointHour());
    	        		return R.ok().put("notice", notice);
    				}
				}
    		}
    	}
    	return R.error();
    }
    
    @GetMapping("getGymList")
    public R getGymList(@RequestParam Map<String, Object> params) {
    	List<GymEntity> gymList = gymService.queryList(params);
    	List<OrderGymEntity> orderGymList = orderGymService.queryReserved(params);
    	return R.ok().put("orderGymList", orderGymList).put("gymList", gymList);
    }
    
    @Login
    @GetMapping("getOrderGym")
    public R getOrderGym(String appointDate, Long categoryId){
    	Map<String, Object> params = new HashMap<String, Object>();
    	params.put("appointDate", appointDate);
    	params.put("categoryId", categoryId);
    	List<OrderGymEntity> orderGymList = orderGymService.queryReserved(params);
    	return R.ok().put("orderGymList", orderGymList);
    }
    
    @Login
    @GetMapping("statistics")
    public R statistics(@RequestAttribute("userId") Integer userId, @RequestParam Map<String, Object> params) {
    	
    	params.put("memberId", userId);
    	params.put("orderStatus", 1);
    	Integer countNoPay = orderService.queryTotal(params);
    	params.put("orderStatus", 2);
    	Integer countNoTransfer = orderService.queryTotal(params);
    	params.put("orderStatus", 3);
    	Integer countNoConfirm = orderService.queryTotal(params);
    	params.put("orderStatus", 4);
    	Integer countSuccess = orderService.queryTotal(params);
    	
    	Map<String, Object> result = new HashMap<String, Object>();
    	result.put("count_no_pay", countNoPay);
    	result.put("count_no_transfer", countNoTransfer);
    	result.put("count_no_confirm", countNoConfirm);
    	result.put("count_success", countSuccess);
    	return R.ok().put("statistics", result);
    }
    
    
    @Login
    @GetMapping("getHour")
    public R getHour(String orderNum){
    	OrderEntity order =orderService.queryByOrderNum(orderNum);
    	long bengin = order.getCreateTime().getTime();
    	long end = new Date().getTime();
    	BigDecimal hour = new BigDecimal(bengin - end).divide(new BigDecimal(60 * 60 * 1000), RoundingMode.HALF_UP);
    	return R.ok().put("hour", hour);
    }
}
