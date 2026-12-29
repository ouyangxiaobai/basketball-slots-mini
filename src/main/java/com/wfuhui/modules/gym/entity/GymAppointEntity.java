package com.wfuhui.modules.gym.entity;

import java.io.Serializable;
import java.util.Date;



/**
 * 项目预约
 * 
 * @author lizhengle
 * @email 2803180149@qq.com
 * @date 2018-09-15 23:36:46
 */
public class GymAppointEntity implements Serializable {
	private static final long serialVersionUID = 1L;
	
	//主键
	private Integer id;
	//预约日期
	private Date appointDate;
	//项目id
	private Integer categoryId;
	//内容
	private String json;

	/**
	 * 设置：主键
	 */
	public void setId(Integer id) {
		this.id = id;
	}
	/**
	 * 获取：主键
	 */
	public Integer getId() {
		return id;
	}
	
	public Date getAppointDate() {
		return appointDate;
	}
	public void setAppointDate(Date appointDate) {
		this.appointDate = appointDate;
	}
	/**
	 * 设置：项目id
	 */
	public void setCategoryId(Integer categoryId) {
		this.categoryId = categoryId;
	}
	/**
	 * 获取：项目id
	 */
	public Integer getCategoryId() {
		return categoryId;
	}
	/**
	 * 设置：内容
	 */
	public void setJson(String json) {
		this.json = json;
	}
	/**
	 * 获取：内容
	 */
	public String getJson() {
		return json;
	}
}
