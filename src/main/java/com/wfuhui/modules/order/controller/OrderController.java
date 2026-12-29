package com.wfuhui.modules.order.controller;

import com.github.binarywang.wxpay.bean.request.WxPayRefundRequest;
import com.google.gson.Gson;
import com.google.gson.reflect.TypeToken;
import com.google.zxing.BarcodeFormat;
import com.google.zxing.EncodeHintType;
import com.google.zxing.MultiFormatWriter;
import com.google.zxing.WriterException;
import com.google.zxing.common.BitMatrix;
import com.google.zxing.qrcode.decoder.ErrorCorrectionLevel;
import com.thoughtworks.xstream.core.util.Types;
import com.wfuhui.common.utils.Query;
import com.wfuhui.common.utils.R;
import com.wfuhui.modules.gym.dao.GymAppointDao;
import com.wfuhui.modules.gym.entity.GymAppoint;
import com.wfuhui.modules.gym.entity.GymAppointEntity;
import com.wfuhui.modules.gym.entity.GymTime;
import com.wfuhui.modules.gym.service.CategoryService;
import com.wfuhui.modules.member.entity.MemberEntity;
import com.wfuhui.modules.member.service.MemberService;
import com.wfuhui.modules.order.dao.OrderCategoryDao;
import com.wfuhui.modules.order.entity.OrderCategoryEntity;
import com.wfuhui.modules.order.entity.OrderEntity;
import com.wfuhui.modules.order.entity.OrderGymEntity;
import com.wfuhui.modules.order.service.OrderGymService;
import com.wfuhui.modules.order.service.OrderService;
import org.apache.commons.lang.StringUtils;
import org.apache.shiro.authz.annotation.RequiresPermissions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.*;

import javax.servlet.http.HttpServletResponse;

import java.io.File;
import java.io.IOException;
import java.math.BigDecimal;
import java.nio.file.Path;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

/**
 * 订单
 * 
 * @author lzl
 * @email 2803180149@qq.com
 * @date 2017-07-14 13:43:12
 */
@RestController
@RequestMapping("/order")
public class OrderController {
	@Autowired
	private OrderService orderService;
	@Autowired
	private OrderGymService orderGymService;
	@Autowired
	private CategoryService categoryService;
	@Autowired
	private MemberService userInfoService;
	
	@Value("${fileupload.filepath}")
	String filePath;
	
	@Value("${fileupload.server}")
	String serverUrl;
	
	/**
	 * 列表
	 */
	@RequestMapping("/list")
	public R list(@RequestParam Map<String, Object> params){
		if(params.get("types") != null){
			params.put("types", params.get("types").toString().split(","));
		}
		//查询列表数据
        Query query = new Query(params);
		List<OrderEntity> orderList = orderService.queryList(query);
		int total = orderService.queryTotal(query);
		return R.ok().put("rows", orderList).put("total", total);
	}

	@RequestMapping("/gymList")
	public R gymList(@RequestParam Map<String, Object> params){
		//查询列表数据
		Query query = new Query(params);
		List<OrderGymEntity>  list = orderGymService.queryList(params);
		int total = orderService.queryTotal(query);
		return R.ok().put("rows", list).put("total", total);
	}

	@RequestMapping("/appointlist")
	public R appointlist(@RequestParam Map<String, Object> params){
		//查询列表数据
        Query query = new Query(params);
		List<OrderEntity> orderList = orderService.queryAppointList(query);
		int total = orderService.queryTotal(query);
		return R.ok().put("rows", orderList).put("total", total);
	}
	
	
	/**
	 * 信息
	 */
	@RequestMapping("/info/{orderId}")
	public R info(@PathVariable("orderId") Integer orderId){
		OrderEntity order = orderService.queryObject(orderId);
		return R.ok().put("order", order);
	}
	
	/**
	 * 保存
	 */
	@RequestMapping("/save")
	public R save(@RequestBody OrderEntity orderEntity){
		orderEntity.setCreateTime(new Date());
    	
    	return R.ok().put("orderNum", orderEntity.getOrderNum()).put("totalAmount", orderEntity.getTotalAmount());
	}
	
	/**
	 * 修改
	 */
	@RequestMapping("/update")
	public R update(@RequestBody OrderEntity order){
		orderService.update(order);
		
		return R.ok();
	}
	
	/**
	 * 删除
	 */
	@RequestMapping("/delete")
	public R delete(@RequestBody Integer[] orderIds){
		orderService.deleteBatch(orderIds);
		return R.ok();
	}
	
	/**
	 * 确认预约
	 * @return
	 */
	@RequestMapping("/confirmAppoint")
	public R confirmAppoint(Integer orderId, Integer orderStatus) {
		OrderEntity order = new OrderEntity();
		order.setOrderId(orderId);
		order.setOrderStatus(orderStatus);
		orderService.update(order);
		return R.ok();
	}
	
	/**
	 * 确认付款
	 * @return
	 */
	@RequestMapping("/payment")
	public R payment(String orderNum,String payType) {
		OrderEntity order = new OrderEntity();
		order.setOrderNum(orderNum);
		order.setPayType(payType);
		orderService.updateByNum(order);
		return R.ok();
	}
	
	/**
	 * 取消订单
	 * @return
	 */
	@RequestMapping("/celOrder")
	public R celOrder(@RequestBody Integer orderId) throws Exception {
		OrderEntity order = new OrderEntity();
		order.setOrderId(orderId);
		order.setOrderStatus(0);
		orderService.update(order);
    	return R.ok("退订成功");
	}
	
	
}
