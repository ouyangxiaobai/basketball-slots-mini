package com.wfuhui.modules.gym.entity;

import java.math.BigDecimal;
import java.util.List;

public class GymAppoint {

	private Integer gymId;
	
	private String gymName;
	
	private BigDecimal price;


	private List<GymTime> timeList;


	public Integer getGymId() {
		return gymId;
	}

	public void setGymId(Integer gymId) {
		this.gymId = gymId;
	}

	public String getGymName() {
		return gymName;
	}

	public void setGymName(String gymName) {
		this.gymName = gymName;
	}

	public List<GymTime> getTimeList() {
		return timeList;
	}

	public void setTimeList(List<GymTime> timeList) {
		this.timeList = timeList;
	}

	public BigDecimal getPrice() {
		return price;
	}

	public void setPrice(BigDecimal price) {
		this.price = price;
	}
	
}
