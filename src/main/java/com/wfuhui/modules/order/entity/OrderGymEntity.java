package com.wfuhui.modules.order.entity;

import java.io.Serializable;
import java.math.BigDecimal;
import java.util.Date;

import org.springframework.format.annotation.DateTimeFormat;

import com.fasterxml.jackson.annotation.JsonFormat;


/**
 * 
 * 
 * @author lzl
 * @email 2803180149@qq.com
 */
public class OrderGymEntity implements Serializable {
	private static final long serialVersionUID = 1L;
	
	//
	private Integer id;
	//订单ID
	private Integer orderId;
	//体育馆ID
	private Integer gymId;
	
	//体育馆名称
	private String gymName;
	
	private String picUrl;
	
	//体育馆单价
	private BigDecimal price;
		
	//体育馆数量
	private Integer buyNum;
	
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	@JsonFormat(pattern="yyyy-MM-dd")
	private Date appointDate;
	
	private Integer appointHour;
	
	private String orderNum;
	
	//项目Id
	private Integer categoryId;
	//项目名称
	private String categoryName; 

	/**
	 * 获取：项目Id
	 */
	public Integer getCategoryId() {
		return categoryId;
	}
	/**
	 * 设置：项目Id
	 */
	public void setCategoryId(Integer categoryId) {
		this.categoryId = categoryId;
	}
	/**
	 * 获取：项目名称
	 */
	public String getCategoryName() {
		return categoryName;
	}
	/**
	 * 设置：项目名称
	 */
	public void setCategoryName(String categoryName) {
		this.categoryName = categoryName;
	}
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
	 * 设置：订单ID
	 */
	public void setOrderId(Integer orderId) {
		this.orderId = orderId;
	}
	/**
	 * 获取：订单ID
	 */
	public Integer getOrderId() {
		return orderId;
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
	
	public BigDecimal getPrice() {
		return price;
	}
	public void setPrice(BigDecimal price) {
		this.price = price;
	}
	public String getGymName() {
		return gymName;
	}
	public void setGymName(String gymName) {
		this.gymName = gymName;
	}
	public String getPicUrl() {
		return picUrl;
	}
	public void setPicUrl(String picUrl) {
		this.picUrl = picUrl;
	}
	public Integer getBuyNum() {
		return buyNum;
	}
	public void setBuyNum(Integer buyNum) {
		this.buyNum = buyNum;
	}
	public Date getAppointDate() {
		return appointDate;
	}
	public void setAppointDate(Date appointDate) {
		this.appointDate = appointDate;
	}
	public Integer getAppointHour() {
		return appointHour;
	}
	public void setAppointHour(Integer appointHour) {
		this.appointHour = appointHour;
	}
	public String getOrderNum() {
		return orderNum;
	}
	public void setOrderNum(String orderNum) {
		this.orderNum = orderNum;
	}
	
}
