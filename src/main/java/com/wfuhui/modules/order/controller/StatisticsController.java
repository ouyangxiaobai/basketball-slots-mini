package com.wfuhui.modules.order.controller;

import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.wfuhui.common.utils.DateUtils;
import com.wfuhui.common.utils.R;
import com.wfuhui.modules.gym.service.GymService;
import com.wfuhui.modules.member.service.MemberService;
import com.wfuhui.modules.order.service.OrderService;


/**
 * 分类
 * 
 * @author lizhengle
 * @email 2803180149@qq.com
 */
@RestController
@RequestMapping("statistics")
public class StatisticsController {
	@Autowired
	private OrderService orderService;
	@Autowired
	private GymService gymService;
	@Autowired
	private MemberService memberService;
	
	/**
	 * 
	 */
	@RequestMapping("/query")
	public R query(@RequestParam Map<String, Object> params){
		Map<String, Object> map = new HashMap<String, Object>();
		Integer userTotal = memberService.queryTotal(map);
		Integer gymTotal = gymService.queryTotal(map);
		Integer orderTotal = orderService.queryTotal(map);

		// 近7天订单数
		List<Map<String, String>> orderCountList = orderService.queryOrderCount(1l);

		Map<String, Object> result = new HashMap<String, Object>();
		result.put("userTotal", userTotal);
		result.put("orderTotal", orderTotal);
		result.put("gymTotal", gymTotal);
		if (orderCountList != null && orderCountList.size() > 0) {
			result.put("orderCountList", orderCountList);
		} else {
			// 补齐近7天数据，值为0
			Date now = new Date();
			orderCountList = new ArrayList<>();
			for (int i = -7; i < 0; i++) {
				Map<String, String> m = new HashMap<>();
				m.put("createTime", DateUtils.format(org.apache.commons.lang3.time.DateUtils.addDays(now, i)));
				m.put("count", "0");
				orderCountList.add(m);
			}
			result.put("orderCountList", orderCountList);
		}
		return R.ok().put("statistics", result);
	}
	
}
