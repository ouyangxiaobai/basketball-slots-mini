package com.wfuhui.modules.order.api;

import java.util.Date;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestAttribute;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.wfuhui.common.annotation.AuthIgnore;
import com.wfuhui.common.annotation.Login;
import com.wfuhui.common.utils.R;
import com.wfuhui.modules.order.entity.OrderEvaluationEntity;
import com.wfuhui.modules.order.service.OrderEvaluationService;

@RestController
@RequestMapping("/api/orderevaluation")
public class ApiEvaluationController {

	@Autowired
	private OrderEvaluationService orderEvaluationService;
	
	@AuthIgnore
	@RequestMapping("list")
	public R list(@RequestParam Map<String, Object> params){
		List<OrderEvaluationEntity> orderEvaluationList = orderEvaluationService.queryList(params);
		return R.ok().put("orderEvaluationList", orderEvaluationList);
	}
	
	@Login
	@RequestMapping("save")
	public R save(@RequestAttribute("userId") Integer userId, OrderEvaluationEntity orderEvaluation){
		orderEvaluation.setUserId(userId);
		orderEvaluation.setCreateTime(new Date());
		orderEvaluationService.save(orderEvaluation);
		return R.ok();
	}
}
