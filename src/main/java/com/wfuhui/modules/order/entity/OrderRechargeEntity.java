package com.wfuhui.modules.order.entity;

import java.io.Serializable;
import java.math.BigDecimal;



/**
 * 订单充值
 * 
 * @author lizhengle
 * @email 2803180149@qq.com
 * @date 2018-09-23 23:59:27
 */
public class OrderRechargeEntity implements Serializable {
	private static final long serialVersionUID = 1L;
	
	//主键
	private Integer id;
	//订单id
	private Integer orderId;
	// 有效天数
	private Integer rechargeId;
	//金额
	private BigDecimal amount;
	//赠送金额
	private BigDecimal amountGive;
//	// 有效天数
//	private Integer valid;


//	public Integer getValid() {
//		return valid;
//	}
//
//	public void setValid(Integer valid) {
//		this.valid = valid;
//	}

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
	/**
	 * 设置：订单id
	 */
	public void setOrderId(Integer orderId) {
		this.orderId = orderId;
	}
	/**
	 * 获取：订单id
	 */
	public Integer getOrderId() {
		return orderId;
	}
	/**
	 * 设置：有效天数
	 */
	public void setRechargeId(Integer rechargeId) {
		this.rechargeId = rechargeId;
	}
	/**
	 * 获取：有效天数
	 */
	public Integer getRechargeId() {
		return rechargeId;
	}
	/**
	 * 设置：金额
	 */
	public void setAmount(BigDecimal amount) {
		this.amount = amount;
	}
	/**
	 * 获取：金额
	 */
	public BigDecimal getAmount() {
		return amount;
	}
	/**
	 * 设置：赠送金额
	 */
	public void setAmountGive(BigDecimal amountGive) {
		this.amountGive = amountGive;
	}
	/**
	 * 获取：赠送金额
	 */
	public BigDecimal getAmountGive() {
		return amountGive;
	}
}
