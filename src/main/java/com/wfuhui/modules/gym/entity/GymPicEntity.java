package com.wfuhui.modules.gym.entity;

import java.io.Serializable;



/**
 * 体育馆图片
 * 
 * @author lzl
 * @email 2803180149@qq.com
 * @date 2017-07-14 13:43:12
 */
public class GymPicEntity implements Serializable {
	private static final long serialVersionUID = 1L;
	
	//
	private Integer id;
	//体育馆ID
	private Integer gymId;
	//图片
	private String picUrl;

	/**
	 * 设置：
	 */
	public void setId(Integer id) {
		this.id = id;
	}
	/**
	 * 获取：
	 */
	public Integer getId() {
		return id;
	}
	/**
	 * 设置：体育馆ID
	 */
	public void setGymId(Integer gymId) {
		this.gymId = gymId;
	}
	/**
	 * 获取：体育馆ID
	 */
	public Integer getGymId() {
		return gymId;
	}
	
	public String getPicUrl() {
		return picUrl;
	}
	public void setPicUrl(String picUrl) {
		this.picUrl = picUrl;
	}
	
}
