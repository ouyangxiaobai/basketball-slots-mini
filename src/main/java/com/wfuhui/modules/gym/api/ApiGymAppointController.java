package com.wfuhui.modules.gym.api;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.google.gson.Gson;
import com.wfuhui.common.utils.DateUtils;
import com.wfuhui.common.utils.R;
import com.wfuhui.modules.gym.entity.GymEntity;
import com.wfuhui.modules.gym.entity.GymAppoint;
import com.wfuhui.modules.gym.entity.GymAppointEntity;
import com.wfuhui.modules.gym.entity.GymTime;
import com.wfuhui.modules.gym.service.GymAppointService;
import com.wfuhui.modules.gym.service.GymService;

@RestController
@RequestMapping("/api/gymappoint")
public class ApiGymAppointController {

	@Autowired
	private GymAppointService gymAppointService;
	
	@Autowired
	private GymService gymService;
	
	@RequestMapping("getInfo")
	public R getInfo(String appointDate, Integer categoryId) {
		Map<String, Object> params = new HashMap<String, Object>();
		params.put("appointDate", appointDate);
		params.put("categoryId", categoryId);
		GymAppointEntity gymAppoint = gymAppointService.get(params);
		if(gymAppoint == null) {
			gymAppoint = initGymAppoint(appointDate, categoryId);
		}
		return R.ok().put("gymAppoint", gymAppoint);
	}

	private GymAppointEntity initGymAppoint(String appointDate, Integer categoryId) {
		Map<String, Object> params = new HashMap<String, Object>();
		params.put("categoryId", categoryId);
		params.put("sidx", "sort");
		params.put("order", "asc");
		List<GymEntity> gymList = gymService.queryList(params);
		if(gymList == null) {
			return null;
		}
		List<GymAppoint> gymAppointList = new ArrayList<GymAppoint>();
		for (GymEntity gym : gymList) {
			GymAppoint gymAppoint = new GymAppoint();
			gymAppoint.setGymId(gym.getId());
			gymAppoint.setGymName(gym.getGymName());
			gymAppoint.setPrice(gym.getPrice());
			List<GymTime> timeList = new ArrayList<GymTime>();
			for(int i=9; i<21; i++) {
				GymTime gymTime = new GymTime();
				gymTime.setGymId(gym.getId());
				gymTime.setStatus(gym.getStatus());
				gymTime.setTime(i);
				gymTime.setPrice(gym.getPrice());
				timeList.add(gymTime);
			}
			gymAppoint.setTimeList(timeList);
			gymAppointList.add(gymAppoint);
		}
		
		GymAppointEntity gymAppointEntity = new GymAppointEntity();
		//gymAppointEntity.setAppointDate(DateUtils.toDate(appointDate, "yyyy-MM-dd"));
		gymAppointEntity.setCategoryId(categoryId);
		gymAppointEntity.setJson(new Gson().toJson(gymAppointList));
		
		gymAppointService.save(gymAppointEntity);
		return gymAppointEntity;
	}
}
