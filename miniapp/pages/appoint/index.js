var Util = require('../../utils/util.js');
const app = getApp();
var f = false;
Page({

    /**
     * 页面的初始数据
     */
    data: {
        date: "",
        gym: null,
        phoneNumber: "",
        dateList: [],
        timeList: [],
        gymList: [],
        times: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
        totalAmount: 0,
        selectGym: [],
        hasSelected: [],
        nowDate: ''
    },

    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function(options) {
        this.setData({
                categoryId: options.categoryId,
                categoryName: options.categoryName,
                categoryPicUrl: options.categoryPicUrl,
                date: options.date
            })
            //this.getGym();
        this.getGymAppoint();
        this.initDate();
        this.initTime();
    },

    initDate: function() {
        var dates = [];
        for (var i = 0; i < 7; i++) {
            var date = {
                date: Util.formatAddDate(new Date(), i),
                week: Util.getWeek(new Date(), i),
                day: Util.formatMonthDay(new Date(), i)
            };
            dates.push(date);
        }
        this.setData({
            dates: dates,
            nowDate: Util.formatAddDate(new Date(), 0)
        })
    },

    isSelected: function(gymId, time) {
        var hasSelected = this.data.hasSelected
        for (var i = 0; i < hasSelected.length; i++) {
            if (hasSelected[i].gymId == gymId && hasSelected[i].appointHour == time) {
                return true;
            }
        }
        return false;
    },

    getGymAppoint: function() {
        wx.showLoading();
        var that = this;
        wx.request({
            url: app.globalData.domain + '/api/gymappoint/getInfo',
            data: {
                storeId: app.globalData.storeId,
                token: app.globalData.token,
                categoryId: that.data.categoryId,
                appointDate: that.data.date
            },
            success: function(res) {
                if (res.data.code == 0) {
                    var gymList = JSON.parse(res.data.gymAppoint.json);

                    if (gymList.length == 0) {
                        return;
                    }
                    var hour = new Date().getHours();
                    var date = Util.formatAddDate(new Date(), 0);
                    for (var i = 0; i < gymList.length; i++) {
                        for (var j = 0; j < gymList[i].timeList.length; j++) {
                            if (that.data.date == date && gymList[i].timeList[j].time < hour) {
                                gymList[i].timeList[j].status = 0
                            }
                        }
                    }
                    that.setData({
                        gymList: gymList
                    })
                }
            },
            complete: function(res) {
                wx.hideLoading();
            }
        })
    },

    getGym: function() {
        var that = this;
        wx.showLoading();
        wx.request({
            url: app.globalData.domain + '/api/order/getGymList',
            data: {
                storeId: app.globalData.storeId,
                token: app.globalData.token,
                categoryId: that.data.categoryId,
                appointDate: that.data.date
            },
            success: function(res) {
                that.setData({
                    hasSelected: res.data.orderGymList
                })
                var gymList = res.data.gymList;
                for (var i = 0; i < gymList.length; i++) {
                    var times = [];
                    var timeList = that.data.timeList;
                    for (var j = 0; j < timeList.length; j++) {
                        var active = '';
                        if (!gymList[i].status) {
                            active = 'item-off';
                            var item = {
                                time: timeList[j].time,
                                active: active
                            };
                            times.push(item);
                            continue;
                        }
                        var hasSelected = that.isSelected(gymList[i].gymId, timeList[j].time);
                        if (hasSelected) {
                            active = 'item-off';
                        }
                        var item = {
                            time: timeList[j].time,
                            active: active
                        };
                        times.push(item);
                    }
                    gymList[i].timeList = times;
                }
                that.setData({
                    gymList: gymList
                });
            },
            complete: function(res) {
                wx.hideLoading();
            }
        })
    },

    initTime: function() {
        var s = 9;
        var e = 22;

        var times = [];

        for (var i = s; i < e; i++) {
            var item = {
                time: i,
                active: ''
            };
            times.push(item);
        }
        this.setData({
            timeList: times
        })
    },

    tabDate: function(e) {
        this.setData({
            totalAmount: null
        })
        var date = e.currentTarget.dataset.date;
        this.setData({
            date: date,
            selectGym: []
        })
        this.getGymAppoint();
    },

    tabTime: function(e) {
        if (f) {
            return;
        }
        f = true;
        // 商品id
        var gymId = e.currentTarget.dataset.id;
        // 时间
        var time = e.currentTarget.dataset.time;
        // 价钱
        var price = e.currentTarget.dataset.price;
        // 商品名
        var gymName = e.currentTarget.dataset.gymname;
        var gym = {
            gymId: gymId,
            gymName: gymName,
            appointDate: this.data.date,
            appointHour: time,
            price: price
        };

        var selectGym = this.data.selectGym;
        var gymList = this.data.gymList;
        var totalAmount = this.data.totalAmount;
        var status = e.currentTarget.dataset.status;
        var gymIndex = e.currentTarget.dataset.gymindex;
        var timeIndex = e.currentTarget.dataset.timeindex;

        if (status == 0 || status == 2) { //停用或已预订
            f = false;
            return;
        }

        if (status == 9) { //取消预订
            var gymTime = gymList[gymIndex].timeList[timeIndex];
            if (selectGym.length > 2) {
                for (var i = 0; i < selectGym.length; i++) {
                    if (selectGym[i].appointHour == gymTime.time) {
                        if (selectGym.length == 3) {
                            if (i == 1) {
                                wx.showToast({
                                    title: '只支持相邻时间段预定',
                                    icon: 'none'
                                })
                                f = false;
                                return;
                            }
                        }
                        if (selectGym.length == 4) {
                            if (i == 1 || i == 2) {
                                wx.showToast({
                                    title: '只支持相邻时间段预定',
                                    icon: 'none'
                                })
                                f = false;
                                return;
                            }
                        }
                    }
                }
            }
            gymList[gymIndex].timeList[timeIndex].status = 1;
            for (var i = 0; i < selectGym.length; i++) {
                if (gymTime.gymId == selectGym[i].gymId && gymTime.time == selectGym[i].appointHour) {
                    selectGym.splice(i, 1);
                }
            }
            totalAmount = totalAmount - price;
            this.setData({
                selectGym: selectGym,
                totalAmount: totalAmount,
                gymList: gymList
            })
        }


        if (selectGym.length == 4) {
            wx.showToast({
                icon: 'none',
                title: '最多只能选择4个场次',
            })
            f = false;
            return;
        }

        if (status == 1) { //预定
            if (selectGym.length > 0) {
                if (gym.gymId != selectGym[0].gymId) {
                    wx.showToast({
                        title: '暂不支持多个场地预定',
                        icon: 'none'
                    })
                    f = false;
                    return;
                }
                var c = false;
                for (var i = 0; i < selectGym.length; i++) {
                    if (selectGym[i].appointHour + 1 == gym.appointHour || selectGym[i].appointHour - 1 == gym.appointHour) {
                        c = true;
                    }
                }
                if (!c) {
                    wx.showToast({
                        title: '请选择临近的时间段',
                        icon: 'none'
                    })
                    f = false;
                    return;
                }
            }
            gymList[gymIndex].timeList[timeIndex].status = 9;
            selectGym.push(gym);
            totalAmount = totalAmount + parseFloat(price);
            this.setData({
                selectGym: selectGym,
                totalAmount: totalAmount,
                gymList: gymList
            })
        }
        f = false;
    },

    tabTimeOld: function(e) {

        var gymId = e.currentTarget.dataset.id;
        var time = e.currentTarget.dataset.time;
        var price = e.currentTarget.dataset.price;
        var gymName = e.currentTarget.dataset.gymname;
        var gym = {
            gymId: gymId,
            gymName: gymName,
            appointDate: this.data.date,
            appointHour: time,
            price: price
        };


        var selectGym = this.data.selectGym;
        var gymList = this.data.gymList;
        var totalAmount = this.data.totalAmount;

        if (selectGym.length == 4) {
            wx.showToast({
                icon: 'none',
                title: '最多只能选择4个场次',
            })
            return;
        }

        var status = e.currentTarget.dataset.status;

        if (!status) {
            return;
        }

        var isSelected = this.isSelected(gymId, time);
        if (isSelected) {
            return;
        }

        for (var k = 0; k < selectGym.length; k++) {
            if (selectGym[k].gymId == gymId && selectGym[k].appointHour == time) {
                for (var i = 0; i < gymList.length; i++) {
                    if (gymList[i].gymId === selectGym[k].gymId) {
                        var timeList = gymList[i].timeList;
                        for (var j = 0; j < timeList.length; j++) {
                            if (timeList[j].time === selectGym[k].appointHour) {
                                timeList[j].active = '';
                                totalAmount = totalAmount - price;

                                selectGym.splice(i, 1);
                                this.setData({
                                    selectGym: selectGym,
                                    totalAmount: totalAmount,
                                    gymList: gymList
                                })
                                return;
                            }
                        }
                    }
                }
            }
        }

        selectGym.push(gym);
        for (var i = 0; i < gymList.length; i++) {
            if (gymList[i].gymId === gym.gymId) {
                var timeList = gymList[i].timeList;
                for (var j = 0; j < timeList.length; j++) {
                    if (timeList[j].time === gym.appointHour) {
                        timeList[j].active = 'item-my';
                        break;
                    }
                }
            }
        }


        totalAmount = totalAmount + parseFloat(price);
        this.setData({
            selectGym: selectGym,
            totalAmount: totalAmount,
            gymList: gymList
        })
    },

    getPhone: function(encryptedData, iv) {
        var that = this;
        wx.request({
            url: app.globalData.domain + '/api/wechat/user/phone',
            data: {
                encryptedData: encryptedData,
                iv: iv,
                sessionKey: app.globalData.sessionKey
            },
            success: function(res) {
                if (res.data.code == 0) {
                    that.setData({
                        phoneNumber: res.data.wechatPhone.phoneNumber
                    })
                }
            }
        })
    },

    buy: function(e) {
        var that = this;
        if (that.data.date == "") {
            wx.showToast({
                icon: 'none',
                title: '请选择日期',
            })
            return;
        }

        if (that.data.selectGym.length == 0) {
            wx.showToast({
                icon: 'none',
                title: '请选择场次',
            })
            return;
        }

        var orderGymList = that.data.selectGym;

        var order = {
            orderCategory: {
                categoryId: that.data.categoryId,
                categoryName: that.data.categoryName,
                picUrl: that.data.categoryPicUrl
            },
            orderGymList: orderGymList,
            totalAmount: that.data.totalAmount,
            storeId: app.globalData.storeId,
            appointDate: that.data.date,
            categoryId: that.data.categoryId,
            orderType: 1
        };

        var orderJSON = JSON.stringify(order);
        wx.navigateTo({
            url: '/pages/order/order-confirm/index?orderJSON=' + orderJSON,
        })

    },

    getSelected: function(appointDate) {
        wx.showLoading();
        var that = this;
        wx.request({
            url: app.globalData.domain + '/api/order/getOrderGym',
            data: {
                storeId: app.globalData.storeId,
                token: app.globalData.token,
                categoryId: that.data.categoryId,
                appointDate: appointDate
            },
            success: function(res) {
                if (res.data.code == 0) {
                    that.setData({
                        hasSelected: res.data.orderGymList
                    })
                }
            },
            complete: function() {
                wx.hideLoading();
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