// pages/order-confirm/index.js
const app = getApp();
var WxPay = require('../../../utils/pay.js');
Page({

    /**
     * 页面的初始数据
     */
    data: {
        payTypes: ["微信支付", "余额支付"],
        payIndex: 0,
        dialogvisible: false,
        coupons: [],
        couponIndex: 0,
        cards: [],
        cardIndex: 0,
        oldTotalAmount: 0,
        totalAmount: 0,
        options: {
            showclose: true,
            showfooter: true,
            closeonclickmodal: true,
            fullscreen: false
        },
        title: 'dialog title',
        opacity: '0.4',
        width: '85',
        position: 'center',
        positions: [{
            title: '居中',
            value: 'center'
        }, {
            title: '顶部',
            value: 'top'
        }, {
            title: '底部',
            value: 'bottom'
        }],
        positionIndex: 0,
        // 输入框参数设置
        inputData: {
            input_value: "", //输入框的初始内容
            value_length: 0, //输入框密码位数
            isNext: false, //是否有下一步的按钮
            get_focus: true, //输入框的聚焦状态
            focus_class: true, //输入框聚焦样式
            value_num: [1, 2, 3, 4, 5, 6], //输入框格子数
            height: "92rpx", //输入框高度
            width: "552rpx", //输入框宽度
            see: false, //是否明文展示
            interval: true, //是否显示间隔格子
        }
    },
    // 取消
    off: function() {
        wx.navigateBack({
            delta: 1
        })
    },
    handleClose: function() {
        console.log("handleClose")
        this.setData({
            dialogvisible: false
        })
    },
    handleOpen: function() {
        console.log("handleOpen")
    },
    handleConfirm: function() {
        console.log("handleConfirm")
        var password = this.data.password;
        if (!password) {
            wx.showToast({
                title: '请输入支付密码',
                icon: 'none'
            })
            return;
        }
        this.setData({
            dialogvisible: false
        })

        //余额支付
        var that = this;
        wx.request({
            url: app.globalData.domain + '/api/order/payBalance',
            data: {
                token: app.globalData.token,
                storeId: app.globalData.storeId,
                orderNum: that.data.orderNum,
                totalAmount: that.data.totalAmount,
                password: password
            },
            success: (res) => {
                wx.hideLoading();
                if (res.data.code == 0) {
                    // wx.redirectTo({
                    //     url: '/pages/order/index',
                    // })
                    wx.navigateBack({
                        delta: 100
                    })
                } else {
                    wx.showToast({
                        title: res.data.msg,
                        image: '../../images/x.png'
                    })
                }
            }
        })

    },

    getPassword: function(e) {
        this.setData({
            password: e.detail.value
        })
    },

    bindPayType: function(e) {
        var that = this;
        this.setData({
            payIndex: e.detail.value,
            payName: that.data.payTypes[e.detail.value]
        })
    },

    bindCoupon: function(e) {
        if (e.detail.value != 0) {
            var order = this.data.order;
            var couponList = this.data.couponList;
            order.totalAmount = 0;
            this.setData({
                order: order,
                memberCouponId: couponList[e.detail.value - 1].id
            })
        } else {
            var order = this.data.order;
            order.totalAmount = this.data.oldTotalAmount;
            this.setData({
                order: order,
                totalAmount: order.totalAmount
            })
        }
        this.setData({
            couponIndex: e.detail.value
        })
    },

    bindCard: function(e) {
        var cardIndex = e.detail.value;
        if (cardIndex > 0) {
            var cardList = this.data.cardList;
            if (cardList[cardIndex - 1].cardType == 1) { //次卡
                var order = this.data.order;
                order.totalAmount = 0;
                this.setData({
                    order: order,
                    memberCardId: cardList[cardIndex - 1].id
                })
            } else if (cardList[cardIndex - 1].cardType == 2) { //年卡
                var order = this.data.order;
                order.totalAmount = (this.data.oldTotalAmount * 0.8).toFixed(2)
                this.setData({
                    order: order
                })
            }
        } else {
            var order = this.data.order;
            order.totalAmount = this.data.oldTotalAmount;
            this.setData({
                order: order,
                totalAmount: order.totalAmount
            })
        }


        this.setData({
            cardIndex: e.detail.value
        })
    },

    // 当组件输入数字6位数时的自定义函数
    valueSix() {
        // 模态交互效果
        wx.showToast({
            title: '支付成功',
            icon: 'success',
            duration: 2000
        })
    },

    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function(options) {
        var orderId = options.orderId;
        console.log(orderId)
        if (orderId) {
            var storeName = wx.getStorageSync('storeName');
            this.setData({
                storeName: storeName
            })
            this.orderDetail(orderId)
        } else {
            var orderJSON = options.orderJSON;
            var order = JSON.parse(orderJSON);
            console.log(order)
            var storeName = wx.getStorageSync('storeName');
            var orderGymList = order.orderGymList;
            var oldTotalAmount = 0;
            for (var i = 0; i < orderGymList.length; i++) {
                oldTotalAmount += orderGymList[i].price;
            }
            this.setData({
                order: order,
                oldTotalAmount: oldTotalAmount,
                storeName: storeName,
                totalAmount: order.totalAmount
            })

        }

        //this.getMyCoupon();
        //this.getMyCard();

    },

    getHour: function() {
        wx.showLoading()
        var that = this;
        wx.request({
            url: app.globalData.domain + '/api/order/getHour',
            data: {
                token: app.globalData.token,
                storeId: app.globalData.storeId,
                orderNum: that.data.order.orderNum
            },
            success: (res) => {
                wx.hideLoading();
                var order = that.data.order;
                order.totalAmount = res.data.getHour * that.data.order.orderCategory.price;
                that.setData({
                    order: order
                })
            }
        })

    },

    orderDetail: function(orderId) {
        var that = this;
        wx.request({
            url: app.globalData.domain + '/api/order/orderDetail',
            data: {
                token: app.globalData.token,
                id: orderId
            },
            success: function(res) {
                console.log(res);
                that.setData({
                    order: res.data.order,
                    orderNum: res.data.order.orderNum,
                    totalAmount: res.data.order.totalAmount
                })
            }
        })
    },

    pay: function(e) {
        var that = this;
        var couponIndex = this.data.couponIndex;

        if (this.data.orderNum) {
            if (couponIndex != 0) { //使用优惠券

                return;
            }
            if (that.data.payIndex == 0) { //微信支付
                WxPay.wxpay(app, this.data.totalAmount, this.data.orderNum, function() {
                    // wx.navigateTo({
                    //     url: '/pages/order/index',
                    // })
                    wx.navigateBack({
                        delta: 100
                    })
                });
            } else if (that.data.payIndex == 1) { //余额支付
                that.setData({
                    dialogvisible: true,
                    title: '支付密码'
                })
            }
            return;
        }

        var order = that.data.order;
        order.formId = e.detail.formId;
        wx.showLoading();
        wx.request({
            url: app.globalData.domain + '/api/order/createOrder',
            method: "POST",
            header: {
                token: app.globalData.token
            },
            data: order,
            success: function(res) {
                if (res.data.code == 0) {
                    that.setData({
                        orderNum: res.data.orderNum,
                        totalAmount: res.data.totalAmount
                    })
                    if (that.data.couponIndex != 0) { //使用优惠卷
                        that.payCoupon();
                        return;
                    }

                    if (that.data.cardIndex != 0) {
                        if (that.data.cardList[that.data.cardIndex - 1].cardType == 1) { //次卡
                            that.payCard();
                            return;
                        }
                    }

                    wx.redirectTo({
                      url: '/pages/order/order-list/index',
                    })
                    return;
                    if (that.data.payIndex == 0) { //微信支付
                        WxPay.wxpay(app, res.data.totalAmount, res.data.orderNum, function() {
                            wx.navigateBack({
                                delta: 100
                            })
                        });
                    } else if (that.data.payIndex == 1) { //余额支付
                        that.setData({
                            dialogvisible: true,
                            title: '支付密码'
                        })
                    }
                } else {
                    wx.showModal({
                        title: '提示',
                        content: res.data.msg,
                        showCancel: false,
                        success: function(e) {

                        }
                    })
                }
            },
            complete: function(res) {
                wx.hideLoading();
            }
        })
    },

    payCoupon: function() {
        //优惠卷支付
        var that = this;
        wx.request({
            url: app.globalData.domain + '/api/order/payCoupon',
            data: {
                token: app.globalData.token,
                storeId: app.globalData.storeId,
                orderNum: that.data.orderNum,
                totalAmount: that.data.totalAmount,
                memberCouponId: that.data.memberCouponId
            },
            success: (res) => {
                wx.hideLoading();
                if (res.data.code == 0) {
                    // wx.redirectTo({
                    //     url: '/pages/order/index',
                    // })
                    wx.navigateBack({
                        delta: 100
                    })
                } else {
                    wx.showToast({
                        title: res.data.msg,
                        image: '../../images/x.png'
                    })
                }
            }
        })
    },

    payCard: function() {
        //会员次卡支付
        var that = this;
        wx.request({
            url: app.globalData.domain + '/api/order/payCard',
            data: {
                token: app.globalData.token,
                storeId: app.globalData.storeId,
                orderNum: that.data.orderNum,
                totalAmount: that.data.totalAmount,
                memberCardId: that.data.memberCardId
            },
            success: (res) => {
                wx.hideLoading();
                if (res.data.code == 0) {
                    // wx.redirectTo({
                    //     url: '/pages/order/index',
                    // })
                    wx.navigateBack({
                        delta: 100
                    })
                } else {
                    wx.showToast({
                        title: res.data.msg,
                        image: '../../images/x.png'
                    })
                }
            }
        })
    },

    showExplain: function() {
        wx.navigateTo({
            url: '/pages/statement/index',
        })
    },

    getMyCoupon: function() {
        var that = this;
        wx.request({
            url: app.globalData.domain + '/api/coupon/getMyCoupon',
            header: {
                token: app.globalData.token
            },
            data: {
                storeId: app.globalData.storeId,
                status: 1
            },
            success: (res) => {
                if (res.data.code == 0) {
                    var couponList = res.data.couponList;
                    var coupons = ["使用优惠卷"];
                    for (var i = 0; i < couponList.length; i++) {
                        coupons.push(couponList[i].couponName);
                    }
                    that.setData({
                        couponList: res.data.couponList,
                        coupons: coupons
                    })
                }
            }
        })
    },

    getMyCard: function() {
        var that = this;
        wx.request({
            url: app.globalData.domain + '/api/membercard/list',
            header: {
                token: app.globalData.token
            },
            data: {
                storeId: app.globalData.storeId
            },
            success: (res) => {
                if (res.data.code == 0) {
                    var cardList = res.data.userCardList;
                    var cards = ["使用会员卡"];
                    for (var i = 0; i < cardList.length; i++) {
                        var cardName = '';
                        if (cardList[i].cardType == 1) {
                            cardName = '会员次卡'
                        } else if (cardList[i].cardType == 2) {
                            cardName = '会员年卡'
                        }
                        cards.push(cardName);
                    }
                    that.setData({
                        cardList: res.data.userCardList,
                        cards: cards
                    })
                }
            }
        })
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