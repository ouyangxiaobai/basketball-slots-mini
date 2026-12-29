package com.wfuhui.modules.gym.service.impl;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.wfuhui.modules.gym.dao.CategoryDao;
import com.wfuhui.modules.gym.dao.GymDao;
import com.wfuhui.modules.gym.dao.GymPicDao;
import com.wfuhui.modules.gym.entity.GymEntity;
import com.wfuhui.modules.gym.entity.GymPicEntity;
import com.wfuhui.modules.gym.service.GymService;



@Service("gymService")
public class GymServiceImpl implements GymService {
	@Autowired
	private GymDao gymDao;
	@Autowired
	private GymPicDao gymPicDao;
	
	@Override
	public GymEntity queryObject(Integer gymId){
		List<GymPicEntity> gymPicList = gymPicDao.queryByGymId(gymId);
		GymEntity gym = gymDao.queryObject(gymId);
		gym.setGymPicList(gymPicList);
		return gym;
	}
	
	@Override
	public List<GymEntity> queryList(Map<String, Object> map){
		List<GymEntity> gymList = gymDao.queryList(map);
		return gymList;
	}
	
	@Override
	public int queryTotal(Map<String, Object> map){
		return gymDao.queryTotal(map);
	}
	
	@Transactional
	@Override
	public void save(GymEntity gym){
		gymDao.save(gym);

		if (gym.getGymPicList() != null) {
			List<GymPicEntity> gymList = gym.getGymPicList();
			for (GymPicEntity gymPicEntity : gymList) {
				gymPicEntity.setGymId(gym.getId());
				gymPicDao.save(gymPicEntity);
			}
		}
	}

	@Override
	public void batchAdd(List<GymEntity> gymList) {
		if (gymList != null) {
			for (GymEntity g : gymList) {
				gymDao.save(g);
			}
		}

	}

	@Transactional
	@Override
	public void update(GymEntity gym){
		if(gym.getGymPicList() != null) {
			List<GymPicEntity> gymPicList = gymPicDao.queryByGymId(gym.getId());
			boolean e = isQualsPic(gymPicList, gym.getGymPicList());
			if(!e) {
				gymPicDao.deleteByGymId(gym.getId());
				for (GymPicEntity gymPicEntity : gym.getGymPicList()) {
					gymPicEntity.setGymId(gym.getId());
					gymPicDao.save(gymPicEntity);
				}
			}
		}
		gymDao.update(gym);
	}
	
	private boolean isQualsPic(List<GymPicEntity> gymPicList, List<GymPicEntity> gymPicList2) {
		if(gymPicList.size() == gymPicList2.size()) {
			for (int i = 0; i < gymPicList.size(); i++) {
				if(!gymPicList.get(i).getPicUrl().equals(gymPicList2.get(i).getPicUrl())) {
					return false;
				}
			}
			return true;
		}
		return false;
	}
	
	@Override
	public void delete(Integer gymId){
		gymDao.delete(gymId);
	}
	
	@Override
	public void deleteBatch(Integer[] gymIds){
		gymDao.deleteBatch(gymIds);
	}
	
}
