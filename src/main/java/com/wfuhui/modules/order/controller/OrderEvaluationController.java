package com.wfuhui.modules.order.controller;

import java.util.List;
import java.util.Map;

import org.apache.shiro.authz.annotation.RequiresPermissions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.wfuhui.common.utils.Query;
import com.wfuhui.common.utils.R;
import com.wfuhui.modules.order.entity.OrderEvaluationEntity;
import com.wfuhui.modules.order.service.OrderEvaluationService;


/**
 * 订单评价
 * 
 * @author lzl
 * @email 1397593242@qq.com
 */
@RestController
@RequestMapping("/order/evaluation")
public class OrderEvaluationController {
	@Autowired
	private OrderEvaluationService evaluationService;
	
	/**
	 * 列表
	 */
	@RequestMapping("/list")
	public R list(@RequestParam Map<String, Object> params){
		//查询列表数据
        Query query = new Query(params);

		List<OrderEvaluationEntity> evaluationList = evaluationService.queryList(query);
		int total = evaluationService.queryTotal(query);
		
		return R.ok().put("rows", evaluationList).put("total", total);
		
	}
	
	
	/**
	 * 信息
	 */
	@RequestMapping("/info/{id}")
	public R info(@PathVariable("id") Integer id){
		OrderEvaluationEntity evaluation = evaluationService.queryObject(id);
		
		return R.ok().put("evaluation", evaluation);
	}
	
	/**
	 * 保存
	 */
	@RequestMapping("/save")
	public R save(@RequestBody OrderEvaluationEntity evaluation){
		evaluationService.save(evaluation);
		
		return R.ok();
	}
	
	/**
	 * 修改
	 */
	@RequestMapping("/update")
	public R update(@RequestBody OrderEvaluationEntity evaluation){
		evaluationService.update(evaluation);
		
		return R.ok();
	}
	
	/**
	 * 删除
	 */
	@RequestMapping("/delete")
	public R delete(@RequestBody Integer[] ids){
		evaluationService.deleteBatch(ids);
		
		return R.ok();
	}
	
}
