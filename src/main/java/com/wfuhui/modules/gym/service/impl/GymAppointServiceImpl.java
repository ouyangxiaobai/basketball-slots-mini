package com.wfuhui.modules.gym.service.impl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.Calendar;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import com.google.gson.Gson;
import com.google.gson.reflect.TypeToken;
import com.wfuhui.common.exception.RException;
import com.wfuhui.modules.gym.dao.GymAppointDao;
import com.wfuhui.modules.gym.entity.GymAppoint;
import com.wfuhui.modules.gym.entity.GymAppointEntity;
import com.wfuhui.modules.gym.entity.GymTime;
import com.wfuhui.modules.gym.service.GymAppointService;



@Service("gymAppointService")
public class GymAppointServiceImpl implements GymAppointService {
	@Autowired
	private GymAppointDao gymAppointDao;
	
	@Override
	public GymAppointEntity queryObject(Integer id){
		return gymAppointDao.queryObject(id);
	}
	
	@Override
	public List<GymAppointEntity> queryList(Map<String, Object> map){
		return gymAppointDao.queryList(map);
	}
	
	@Override
	public int queryTotal(Map<String, Object> map){
		return gymAppointDao.queryTotal(map);
	}
	
	@Override
	public void save(GymAppointEntity gymAppoint){
		gymAppointDao.save(gymAppoint);
	}
	
	@Override
	public void update(GymAppointEntity gymAppoint){
		//判断场地状态
        Map<String, Object> param = new HashMap<String, Object>();
        
        String gymjson = gymAppoint.getJson();
        List<GymAppoint> gym = new Gson().fromJson(gymjson, new TypeToken<List<GymAppoint>>() {}.getType());
        String appoint = gymAppoint.getAppointDate().toInstant().atZone(ZoneId.systemDefault()).format(DateTimeFormatter.ofPattern("yyyy-MM-dd")); 
        param.put("appointDate", appoint);
        param.put("categoryId", gymAppoint.getCategoryId());
        //查询数据库同时数据
        GymAppointEntity gymAppointEntity = gymAppointDao.get(param);
        String json = gymAppointEntity.getJson();
        List<GymAppoint> gymAppointList = new Gson().fromJson(json, new TypeToken<List<GymAppoint>>() {}.getType());
        for (GymAppoint gymAppoints : gymAppointList) {
            for (GymTime gymTime : gymAppoints.getTimeList()) {
                for (GymAppoint good : gym) {
                	for(GymTime goodTime : good.getTimeList()){
                		if (gymTime.getGymId() == good.getGymId() && goodTime.getTime() == gymTime.getTime()) {
                			if (gymTime.getStatus() == 2) {
                				if(goodTime.getStatus() != 2){
                					Calendar appointDate = Calendar.getInstance();
                					appointDate.setTime(gymAppoint.getAppointDate());
                					throw new RException("该场地不能预定");
                				}
                			} else {
                				
                			}
                		}
                	}
                }
            }
        }
        gymAppointEntity.setJson(new Gson().toJson(gymAppointList));
		gymAppointDao.update(gymAppoint);
	}
	
	@Override
	public void delete(Integer id){
		gymAppointDao.delete(id);
	}
	
	@Override
	public void deleteBatch(Integer[] ids){
		gymAppointDao.deleteBatch(ids);
	}

	@Override
	public GymAppointEntity get(Map<String, Object> params) {
		return gymAppointDao.get(params);
	}
	
}
