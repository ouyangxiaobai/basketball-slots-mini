//index.js
//获取应用实例
const app = getApp()

Page({
    data: {
        autoplay: true,
        interval: 3000,
        duration: 1000,
        bannerList: [],
        categoryList: [],
        gymList: [],
        bannerHeight: 0,
        categoryHeight: 0,
        shopHeight: 0,
        noticeHeight: 0
    },
    onLoad: function() {
        var that = this;
        wx.getSystemInfo({
            success: function(res) {
                console.log(res);
                that.setData({
                    bannerHeight: res.windowHeight / 53 * 15 - 5,
                    categoryHeight: res.windowHeight / 53 * 17 - 5,
                    shopHeight: res.windowHeight / 53 * 17 - 5,
                    noticeHeight: res.windowHeight / 53 * 5 - 5
                })
            }
        });
        this.getStoreInfo();
        this.getAdvert();
        this.getCategory();
        this.getNotice();
    },

    toProject: function(e) {
        var id = e.currentTarget.dataset.id;
        // if (id == 6){
        //   wx.navigateTo({
        //     url: '/pages/appoint-swim/index?categoryId=' + id,
        //   })
        //   return;
        // }
        wx.navigateTo({
            url: '/pages/project/index?categoryId=' + id,
        })
    },

    getStoreInfo: function() {
        var that = this;
        wx.request({
            url: app.globalData.domain + '/api/store/info/' + app.globalData.storeId,
            success: function(res) {
                if (res.data.code == 0) {
                    wx.setStorageSync('storeName', res.data.store.name);
                    wx.setStorageSync('phone', res.data.store.phone);
                    wx.setNavigationBarTitle({
                        title: wx.getStorageSync('storeName')
                    })
                    that.setData({
                        store: res.data.store
                    })
                }
            }
        })
    },

    getAdvert: function() {
        var that = this;
        wx.request({
            url: app.globalData.domain + '/api/advert/list',
            data: {
                storeId: app.globalData.storeId
            },
            success: function(res) {
                var advertList = new Array();
                res.data.advertList.forEach(element => {
                    if (element.enable == 1) {
                        advertList.push(element)
                    }
                });
                that.setData({
                    bannerList: advertList
                });
            }
        })
    },

    getCategory: function() {
        var that = this;
        wx.request({
            url: app.globalData.domain + '/api/category/list',
            data: {
                storeId: app.globalData.storeId
            },
            success: function(res) {
                that.setData({
                    categoryList: res.data.categoryList
                });
            }
        })
    },

    getGym: function() {
        var that = this;
        wx.request({
            url: app.globalData.domain + '/api/gym/list',
            data: {
                storeId: app.globalData.storeId,
                page: 1,
                limit: 10
            },
            success: function(res) {
                if (res.data.code == 0) {
                    that.setData({
                        gymList: res.data.gymList
                    });
                }

            }
        })
    },

    onPullDownRefresh: function() {
        this.setData({
            page: 1
        });
        wx.showNavigationBarLoading()
        this.getStoreInfo();
        this.getAdvert();
        this.getCategory();
        setTimeout(function() {
            wx.hideNavigationBarLoading() //完成停止加载
            wx.stopPullDownRefresh() //停止下拉刷新
        }, 1000);
    },

    onShareAppMessage: function() {
        var path = '/pages/index/index';
        return {
            title: wx.getStorageSync('storeName'),
            path: path,
            success: function(res) {
                // 转发成功
            },
            fail: function(res) {
                // 转发失败
            }
        }
    },

    phone: function() {
        wx.makePhoneCall({
            phoneNumber: wx.getStorageSync('phone')
        })
    },

    onShow: function() {
        if (app.globalData.token) {
            this.getNotice();
        }
    },

    getNotice: function() {
        var that = this;
        wx.request({
            url: app.globalData.domain + '/api/order/getNotice',
            data: {
                token: app.globalData.token,
                storeId: app.globalData.storeId
            },
            success: function(res) {
                if (res.data.code == 0) {
                    that.setData({
                        notice: res.data.notice
                    });
                }
            }
        })
    }
})