package com.wfuhui.modules.gym.api;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.wfuhui.common.utils.Query;
import com.wfuhui.common.utils.R;
import com.wfuhui.modules.gym.entity.GymEntity;
import com.wfuhui.modules.gym.service.GymService;

@RestController
@RequestMapping("/api/gym")
public class ApiGymController {
	
	@Autowired
	private GymService gymService;
	
    @GetMapping("list")
    public R list(@RequestParam Map<String, Object> params){
    	if(params.get("page") == null) {
    		params.put("page", 1);
    	}
    	if(params.get("limit") == null) {
    		params.put("limit", 10);
    	}
    	
    	if(params.get("gymType") == null) {
    		int[] gymTypes = {1, 2};
    		params.put("gymTypes", gymTypes);
    	}
    	
    	params.put("sidx", "sort");
    	params.put("order", "ASC");
    	Query query = new Query(params);
    	List<GymEntity> gymList = gymService.queryList(query);
        return R.ok().put("gymList", gymList);
    }
    
    @GetMapping("detail")
    public R detail(int id){
    	GymEntity gym = gymService.queryObject(id);
    	return R.ok().put("gym", gym);
    }
}
