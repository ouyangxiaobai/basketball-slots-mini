package com.wfuhui.modules.order.entity;

import java.io.Serializable;
import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

import org.springframework.format.annotation.DateTimeFormat;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.wfuhui.modules.member.entity.MemberEntity;


/**
 * 订单
 * 
 * @author lzl
 * @email 2803180149@qq.com
 */
public class OrderEntity implements Serializable {
	private static final long serialVersionUID = 1L;
	
	//
	private Integer orderId;
	//订单编号
	private String orderNum;
	
	private Integer memberId;
	
	private MemberEntity member;
	
	//订单金额
	private BigDecimal totalAmount;
	//订单状态，1：待付款，2：代发货，3：代收货，4：已完成
	private Integer orderStatus;
	//创建时间
	private Date createTime;
	
	//备注
	private String remark;
	
	private List<OrderGymEntity> orderGymList;

	//项目
	private OrderCategoryEntity orderCategory;
	
	private Date startTime;
	
	private Date endTime;
	
    /**
     * 店铺ID
     */
    private Long storeId;

	/**
	 * 1：团体   2：个人
	 */
	private Integer orderType;

	/**
	 * 付款类型：wechat微信，balance余额
	 */
	private String payType;
	
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	@JsonFormat(pattern="yyyy-MM-dd")
	private Date appointDate;
	
	private String qrCode;
	
	private Integer categoryId;
	
	private OrderRechargeEntity orderRecharge;
	//场地编码
	private Integer gymId;
	

	public Integer getGymId() {
		return gymId;
	}
	public void setGymId(Integer gymId) {
		this.gymId = gymId;
	}

	private String formId;

	
	public Integer getOrderId() {
		return orderId;
	}
	public void setOrderId(Integer orderId) {
		this.orderId = orderId;
	}
	/**
	 * 设置：订单编号
	 */
	public void setOrderNum(String orderNum) {
		this.orderNum = orderNum;
	}
	/**
	 * 获取：订单编号
	 */
	public String getOrderNum() {
		return orderNum;
	}
	public BigDecimal getTotalAmount() {
		return totalAmount;
	}
	public void setTotalAmount(BigDecimal totalAmount) {
		this.totalAmount = totalAmount;
	}
	/**
	 * 设置：订单状态，1：待付款，2：代发货，3：代收货，4：已完成
	 */
	public void setOrderStatus(Integer orderStatus) {
		this.orderStatus = orderStatus;
	}
	/**
	 * 获取：订单状态，1：待付款，2：代发货，3：代收货，4：已完成
	 */
	public Integer getOrderStatus() {
		return orderStatus;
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
	
	public Integer getMemberId() {
		return memberId;
	}
	public void setMemberId(Integer memberId) {
		this.memberId = memberId;
	}
	public String getRemark() {
		return remark;
	}
	public void setRemark(String remark) {
		this.remark = remark;
	}
	public Long getStoreId() {
		return storeId;
	}
	public void setStoreId(Long storeId) {
		this.storeId = storeId;
	}
	public Integer getOrderType() {
		return orderType;
	}
	public void setOrderType(Integer orderType) {
		this.orderType = orderType;
	}
	
	public OrderCategoryEntity getOrderCategory() {
		return orderCategory;
	}
	public void setOrderCategory(OrderCategoryEntity orderCategory) {
		this.orderCategory = orderCategory;
	}
	public Date getAppointDate() {
		return appointDate;
	}
	public void setAppointDate(Date appointDate) {
		this.appointDate = appointDate;
	}
	public String getQrCode() {
		return qrCode;
	}
	public void setQrCode(String qrCode) {
		this.qrCode = qrCode;
	}
	public String getPayType() {
		return payType;
	}
	public void setPayType(String payType) {
		this.payType = payType;
	}
	public Date getStartTime() {
		return startTime;
	}
	public void setStartTime(Date startTime) {
		this.startTime = startTime;
	}
	public Date getEndTime() {
		return endTime;
	}
	public void setEndTime(Date endTime) {
		this.endTime = endTime;
	}
	public Integer getCategoryId() {
		return categoryId;
	}
	public void setCategoryId(Integer categoryId) {
		this.categoryId = categoryId;
	}
	public OrderRechargeEntity getOrderRecharge() {
		return orderRecharge;
	}
	public void setOrderRecharge(OrderRechargeEntity orderRecharge) {
		this.orderRecharge = orderRecharge;
	}
	public String getFormId() {
		return formId;
	}
	public void setFormId(String formId) {
		this.formId = formId;
	}
	public MemberEntity getMember() {
		return member;
	}
	public void setMember(MemberEntity member) {
		this.member = member;
	}
	public List<OrderGymEntity> getOrderGymList() {
		return orderGymList;
	}
	public void setOrderGymList(List<OrderGymEntity> orderGymList) {
		this.orderGymList = orderGymList;
	}
	
}
