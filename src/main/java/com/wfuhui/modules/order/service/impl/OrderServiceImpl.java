package com.wfuhui.modules.order.service.impl;

import cn.binarywang.wx.miniapp.bean.WxMaTemplateMessage;

import com.google.gson.Gson;
import com.google.gson.reflect.TypeToken;
import com.wfuhui.common.exception.RException;
import com.wfuhui.common.utils.DateUtils;
import com.wfuhui.common.utils.NumberUtil;
import com.wfuhui.modules.gym.dao.CategoryDao;
import com.wfuhui.modules.gym.dao.GymAppointDao;
import com.wfuhui.modules.gym.dao.GymDao;
import com.wfuhui.modules.gym.entity.*;
import com.wfuhui.modules.member.dao.MemberDao;
import com.wfuhui.modules.order.dao.*;
import com.wfuhui.modules.order.entity.*;
import com.wfuhui.modules.order.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.*;


@Service("orderService")
public class OrderServiceImpl implements OrderService {
    @Autowired
    private OrderDao orderDao;
    @Autowired
    private OrderGymDao orderGymDao;
    @Autowired
    private OrderCategoryDao orderCategoryDao;
    @Autowired
    private MemberDao memberDao;
    @Autowired
    private GymAppointDao gymAppointDao;
    @Autowired
    private OrderRechargeDao orderRechargeDao;
    @Autowired
    private GymDao gymDao;
    @Autowired
    private CategoryDao goosCategoryDao;


    @Override
    public OrderEntity queryObject(Integer orderId) {
        OrderEntity order = orderDao.queryObject(orderId);
        return order;
    }

    @Override
    public List<OrderEntity> queryList(Map<String, Object> map) {
        List<OrderEntity> orderList = orderDao.queryList(map);
        return orderList;
    }

    @Override
    public int queryTotal(Map<String, Object> map) {
        return orderDao.queryTotal(map);
    }

    @Override
    public void save(OrderEntity order) {
        orderDao.save(order);
    }

    @Override
    public void update(OrderEntity order) {
        orderDao.update(order);
    }

    @Override
    public void delete(Integer orderId) {
        orderDao.delete(orderId);
    }

    @Override
    public void deleteBatch(Integer[] orderIds) {
        orderDao.deleteBatch(orderIds);
    }

    /**
     * 生成订单
     *
     * @param orderEntity
     * @param orderNum
     */
    private void orderDaosave(OrderEntity orderEntity, final String orderNum) {
        orderEntity.setOrderNum(orderNum);
        orderDao.save(orderEntity);
    }

    @Override
    @Transactional(rollbackFor = Exception.class)
    public void createOrder(OrderEntity orderEntity) {
        final String orderNum = NumberUtil.getOrderNumber();
        if (orderEntity.getOrderType() == 1) { //场地预约
            List<OrderGymEntity> orderGymList = orderEntity.getOrderGymList();
            if (orderGymList == null) {
                throw new RException("请选择场地和时间后提交");
            }

            for (OrderGymEntity orderGym : orderGymList) {
                Map<String, Object> params = new HashMap<String, Object>();
                String appoint = orderEntity.getAppointDate().toInstant().atZone(ZoneId.systemDefault()).format(DateTimeFormatter.ofPattern("yyyy-MM-dd"));
                params.put("appointDate", appoint);
                params.put("categoryId", orderEntity.getCategoryId());
                GymAppointEntity gymAppointEntity = gymAppointDao.get(params);
                if (gymAppointEntity == null) {
                    continue;
                }
                String json = gymAppointEntity.getJson();
                List<GymAppoint> gymAppointList = new Gson().fromJson(json, new TypeToken<List<GymAppoint>>() {
                }.getType());
                for (GymAppoint gymAppoint : gymAppointList) {
                    for (GymTime gymTime : gymAppoint.getTimeList()) {
                        if (gymTime.getGymId().equals(orderGym.getGymId()) && orderGym.getAppointHour().equals(gymTime.getTime())) {
                            if (gymTime.getStatus() != 1) {
                                throw new RException("该场地已被预定或维护");
                            } else {
                                gymTime.setStatus(2);
                            }
                        }
                    }
                }
                gymAppointEntity.setJson(new Gson().toJson(gymAppointList));
                gymAppointDao.update(gymAppointEntity);
                //修改场地状态结束
            }
            orderDaosave(orderEntity, orderNum);

            for (OrderGymEntity orderGym : orderGymList) {
                OrderGymEntity orderGymEntity = orderGymDao.queryByTime(orderGym);
                if (orderGymEntity != null) {
                    Calendar appointDate = Calendar.getInstance();
                    appointDate.setTime(orderGymEntity.getAppointDate());
                    throw new RException(String.format("【%s】%s月%s号%s点~%s点已被预定", orderGymEntity.getGymName(), appointDate.get(Calendar.MONTH), appointDate.get(Calendar.DATE), orderGymEntity.getAppointHour(), orderGymEntity.getAppointHour() + 1));
                }
                orderGym.setOrderId(orderEntity.getOrderId());
                orderGym.setCategoryId(orderEntity.getCategoryId());
                orderGymDao.save(orderGym);

            }

            OrderCategoryEntity orderCategory = orderEntity.getOrderCategory();
            orderCategory.setOrderId(orderEntity.getOrderId());
            orderCategory.setCategoryId(orderEntity.getCategoryId());
            orderCategoryDao.save(orderCategory);

        } else if (orderEntity.getOrderType() == 2) { //直接进出场

            OrderCategoryEntity orderCategory = orderEntity.getOrderCategory();
            orderDaosave(orderEntity, orderNum);

            orderCategory.setOrderId(orderEntity.getOrderId());
            orderCategoryDao.save(orderCategory);


        } else if (orderEntity.getOrderType() == 3) { //购买会员卡
           

        } else if (orderEntity.getOrderType() == 4) { //充值
            OrderRechargeEntity orderRecharge = orderEntity.getOrderRecharge();
            if (orderRecharge == null) {
                return;
            }
            orderDaosave(orderEntity, orderNum);
            orderRecharge.setOrderId(orderEntity.getOrderId());
            orderRechargeDao.save(orderRecharge);

        }

    }

    /**
     * 微信付款|微信充值
     *
     * @param order
     */
    @Transactional
    @Override
    public void updateByOrderNum(OrderEntity order) {
        OrderEntity orderEntity = orderDao.queryByOrderNum(order.getOrderNum());
        if (orderEntity.getOrderType() == 1) { //预约
            order.setPayType("wechat");
            Map<String, Object> params = new HashMap<String, Object>();
            String appoint = orderEntity.getAppointDate().toInstant().atZone(ZoneId.systemDefault()).format(DateTimeFormatter.ofPattern("yyyy-MM-dd"));
            params.put("appointDate", appoint);
            OrderCategoryEntity orderCategory = orderCategoryDao.queryByOrderId(orderEntity.getOrderId());
            params.put("categoryId", orderCategory.getCategoryId());
            GymAppointEntity gymAppointEntity = gymAppointDao.get(params);
            if (gymAppointEntity == null) {
                return;
            }
            String json = gymAppointEntity.getJson();
            List<GymAppoint> gymAppointList = new Gson().fromJson(json, new TypeToken<List<GymAppoint>>() {
            }.getType());

            List<OrderGymEntity> orderGymList = orderGymDao.queryByOrderNum(order.getOrderNum());

            for (GymAppoint gymAppoint : gymAppointList) {
                for (GymTime gymTime : gymAppoint.getTimeList()) {
                    for (OrderGymEntity orderGym : orderGymList) {
                        if (gymTime.getGymId() == orderGym.getGymId() && orderGym.getAppointHour() == gymTime.getTime()) {
                            gymTime.setStatus(2);
                        }
                    }
                }
            }

            //生成订单
            order.setOrderNum(order.getOrderNum());
            order.setMemberId(orderEntity.getMemberId());
            order.setOrderStatus(2);
            order.setEndTime(new Date());
            orderDao.updateByOrderNum(order);

            //同步场地
            gymAppointEntity.setJson(new Gson().toJson(gymAppointList));
            gymAppointDao.update(gymAppointEntity);

        } else if (orderEntity.getOrderType() == 2) { //直接进出场

        } else if (orderEntity.getOrderType() == 3) { //购买会员卡

        } else if (orderEntity.getOrderType() == 4) { //充值
           
        }
        order.setOrderStatus(2);
        orderDao.updateByOrderNum(order);
    }

    @Override
    public List<Map<String, String>> queryOrderCount(Long storeId) {
        return orderDao.queryOrderCount(storeId);
    }

    @Override
    public List<OrderEntity> queryAppointList(Map<String, Object> map) {
        List<OrderEntity> orderList = orderDao.queryAppointList(map);
        return orderList;
    }

    @Override
    public int sendGym(Integer orderId, String courierNum, Integer logisticsCompanyId, String logisticsCompanyName) {
        OrderEntity o = orderDao.queryObject(orderId);
        // 已经发货
        if (o.getOrderStatus() == 3) {
            return -1;
        }

        OrderEntity order = new OrderEntity();
        order.setOrderId(orderId);
        order.setOrderStatus(3);// 发货状态
        orderDao.update(order);

        return 0;
    }

    @Override
    public OrderEntity queryByOrderNum(String orderNum) {
        return orderDao.queryByOrderNum(orderNum);
    }


    /**
     * PC端确认付款
     *
     * @param order
     */
    @Transactional
    @Override
    public void updateByNum(OrderEntity order) {
        
    }

}
