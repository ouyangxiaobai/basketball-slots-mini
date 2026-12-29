// pages/order/index.js
const app = getApp();
var sliderWidth = 57.6; // 需要设置slider的宽度，用于计算中间位置
var WxPay = require('../../../utils/pay.js')
Page({

    /**
     * 页面的初始数据
     */
    data: {
        tabs: ["未完成", "已完成"],
        activeIndex: 0
    },

    tabClick: function(e) {
        this.setData({
            activeIndex: e.currentTarget.id,
            sliderOffset: e.currentTarget.offsetLeft
        });
        this.getOrderList(this.getStatus(e.currentTarget.id))
    },

    getStatus: function(activeIndex) {
        if (activeIndex == 0) {
            return '1,2';
        } else if (activeIndex == 1) {
            return '3,0';
        }
    },

    getOrderList: function(statuses) {
        var that = this;
        wx.showLoading();
        wx.request({
            url: app.globalData.domain + '/api/order/getOrderList',
            header: {
                token: app.globalData.token
            },
            data: {
                //orderType: 1,
                statuses: statuses,
                types: '1,2',
                storeId: app.globalData.storeId
            },
            success: (res) => {
                wx.hideLoading();
                if (res.data.code == 0) {
                    that.setData({
                        orderList: res.data.orderList
                    });
                }
            },
            complete: function(res) {
                wx.hideLoading();
            }
        })
    },

    orderDetail: function(e) {
        var orderId = e.currentTarget.dataset.id;
        var orderStatus = e.currentTarget.dataset.status;
        var categoryId = e.currentTarget.dataset.categoryid;
        if (orderStatus == 3) {
            wx.request({
                url: app.globalData.domain + '/api/orderevaluation/list',
                header: {
                    token: app.globalData.token
                },
                data: {
                    orderId: orderId
                },
                success: (res) => {
                    if (res.data.code == 0) {
                        if (res.data.orderEvaluationList.length > 0) {
                            wx.showToast({
                                title: '该订单已经评价过',
                                image: '../../images/x.png',
                            })
                            return;
                        } else {
                            wx.navigateTo({
                                url: '/pages/evaluation/index?orderId=' + orderId
                            })
                        }

                    }
                }
            })
            return;
        }
        if (orderStatus == 2) {
            wx.navigateTo({
                url: '/pages/order-detail/index?orderId=' + orderId
            })
        }
    },

    pay: function(e) {
        var totalAmount = e.currentTarget.dataset.totalAmount;
        var orderNum = e.currentTarget.dataset.orderNum;

        WxPay.wxpay(app, totalAmount, orderNum, function() {

        });
    },
    // 取消
    off: function(e) {

    },
    toPay: function(e) {
        console.log(e)
        var orderId = e.currentTarget.dataset.id;
        console.log(orderId)
        wx.navigateTo({
            url: '/pages/order-confirm/index?orderId=' + orderId,
        })
    },

    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function(options) {
        var that = this;

        wx.getSystemInfo({
            success: function(res) {
                that.setData({
                    sliderLeft: (res.windowWidth / that.data.tabs.length - sliderWidth) / 2,
                    sliderOffset: res.windowWidth / that.data.tabs.length * that.data.activeIndex
                });
            }
        });

    },

    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function() {

    },

    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function() {
        var that = this;
        this.getOrderList(that.getStatus(that.data.activeIndex));
    },

    /**
     * 生命周期函数--监听页面隐藏
     */
    onHide: function() {

    },

    /**
     * 生命周期函数--监听页面卸载
     */
    onUnload: function() {

    },

    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh: function() {

    },

    /**
     * 页面上拉触底事件的处理函数
     */
    onReachBottom: function() {

    },

    /**
     * 用户点击右上角分享
     */
    onShareAppMessage: function() {

    }
})