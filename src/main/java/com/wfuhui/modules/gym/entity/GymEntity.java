package com.wfuhui.modules.gym.entity;

import java.io.Serializable;
import java.math.BigDecimal;
import java.util.Date;
import java.util.List;



/**
 * 体育馆
 * 
 * @author lzl
 * @email 2803180149@qq.com
 */
public class GymEntity implements Serializable {
	private static final long serialVersionUID = 1L;
	
	//
	private Integer id;
	//物品名称
	private String gymName;
	//分类ID
	private Integer categoryId;
	//价格
	private BigDecimal price;
	//描述
	private String describe;
	//创建时间
	private Date createTime;
	// 会员卡次数
	private Integer num;
	
	private String picUrl;
	
	private Integer sort;
	
	private List<GymPicEntity> gymPicList;
	
	/**
	 * 分类
	 */
	private CategoryEntity category;
	
	/**
	 * 体育馆类型：1普通体育馆，2预约体育馆，3会员卡
	 */
	private Integer gymType;

	/**
	 * 店铺ID
	 */
	private Long storeId;
	
	private Integer createBy;

	/**
	 * 体育馆上下架状态，0：下架   1：上架
	 */
	private Integer status;
	
	private GymTime gymTime;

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
	 * 设置：物品名称
	 */
	public void setGymName(String gymName) {
		this.gymName = gymName;
	}
	/**
	 * 获取：物品名称
	 */
	public String getGymName() {
		return gymName;
	}
	/**
	 * 设置：分类ID
	 */
	public void setCategoryId(Integer categoryId) {
		this.categoryId = categoryId;
	}
	/**
	 * 获取：分类ID
	 */
	public Integer getCategoryId() {
		return categoryId;
	}
	/**
	 * 设置：价格
	 */
	public void setPrice(BigDecimal price) {
		this.price = price;
	}
	/**
	 * 获取：价格
	 */
	public BigDecimal getPrice() {
		return price;
	}
	/**
	 * 设置：描述
	 */
	public void setDescribe(String describe) {
		this.describe = describe;
	}
	/**
	 * 获取：描述
	 */
	public String getDescribe() {
		return describe;
	}
	/**
	 * 设置：创建时间
	 */
	public void setCreateTime(Date createTime) {
		this.createTime = createTime;
	}
	/**
	 * 获取：创建时间
	 */
	public Date getCreateTime() {
		return createTime;
	}
	
	public CategoryEntity getCategory() {
		return category;
	}
	public void setCategory(CategoryEntity category) {
		this.category = category;
	}
	public List<GymPicEntity> getGymPicList() {
		return gymPicList;
	}
	
	public void setGymPicList(List<GymPicEntity> gymPicList) {
		this.gymPicList = gymPicList;
	}
	
	public Long getStoreId() {
		return storeId;
	}
	public void setStoreId(Long storeId) {
		this.storeId = storeId;
	}
	public Integer getCreateBy() {
		return createBy;
	}
	public void setCreateBy(Integer createBy) {
		this.createBy = createBy;
	}
	public Integer getGymType() {
		return gymType;
	}
	public void setGymType(Integer gymType) {
		this.gymType = gymType;
	}
	public String getPicUrl() {
		return picUrl;
	}
	public void setPicUrl(String picUrl) {
		this.picUrl = picUrl;
	}

	public Integer getStatus() {
		return status;
	}

	public void setStatus(Integer status) {
		this.status = status;
	}

	public Integer getNum() {
		return num;
	}

	public void setNum(Integer num) {
		this.num = num;
	}
	public Integer getSort() {
		return sort;
	}
	public void setSort(Integer sort) {
		this.sort = sort;
	}
	public GymTime getGymTime() {
		return gymTime;
	}
	public void setGymTime(GymTime gymTime) {
		this.gymTime = gymTime;
	}
	
}
