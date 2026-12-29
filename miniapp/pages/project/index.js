// pages/shop/index.js
const app = getApp();
var Util = require('../../utils/util.js');
var wxStar = require('../../wxStar/wxStar.js')
Page({

  /**
   * 页面的初始数据
   */
  data: {
    store: {},
    activeIndex: 1,
    dates: []
  },

  tabClick: function (e) {
    this.setData({
      activeIndex: e.currentTarget.id
    });
  },

  getStoreInfo: function () {
    var that = this;
    wx.request({
      url: app.globalData.domain + '/api/store/info/' + app.globalData.storeId,
      success: function (res) {
        if (res.data.code == 0) {
          that.setData({
            store: res.data.store
          })
          WxParse.wxParse('article', 'html', res.data.store.profile, that, 5);
        }
      }
    })
  },

  getCategory: function () {
    var that = this;
    wx.request({
      url: app.globalData.domain + '/api/category/list',
      data: {
        storeId: app.globalData.storeId
      },
      success: function (res) {
        that.setData({
          categoryList: res.data.categoryList
        });
      }
    })
  },

  initDate: function () {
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
      dates: dates
    })
    console.log(dates)
  },

  appoint: function (e) {
    var date = e.currentTarget.dataset.date;
    var categoryId = this.data.categoryId;
    var categoryName = this.data.category.categoryName;
    var categoryPicUrl = this.data.category.picUrl;
    wx.navigateTo({
      url: '/pages/appoint/index?date=' + date + "&categoryId=" + categoryId + "&categoryName=" + categoryName + "&categoryPicUrl=" + categoryPicUrl,
    })
  },

  getCategoryDetail: function (categoryId) {
    var that = this;
    wx.request({
      url: app.globalData.domain + '/api/category/detail',
      data: {
        id: categoryId
      },
      success: function (res) {
        that.setData({
          category: res.data.category
        });
      }
    })
  },

  getWxStar: function (count) {
    count = count != undefined ? parseInt(count, 10) : 10;
    var str = '';
    for (var i = 1; i <= 10; i++) {
      if (i <= count) str += '1,';
      else str += '0,';
    }
    var arr = str.split(',');
    return [
      [arr[0], arr[1]],
      [arr[2], arr[3]],
      [arr[4], arr[5]],
      [arr[6], arr[7]],
      [arr[8], arr[9]],
    ]

  },

  getEvaluation: function (categoryId) {
    var that = this;
    wx.request({
      url: app.globalData.domain + '/api/orderevaluation/list',
      data: {
        categoryId: categoryId
      },
      success: function (res) {
        var evaluationList = res.data.orderEvaluationList;
        for (var i = 0; i < evaluationList.length; i++) {
          evaluationList[i].wxStar = that.getWxStar(evaluationList[i].star);
        }
        console.log(evaluationList)
        that.setData({
          evaluationList: evaluationList
        });
      }
    })
  },


  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    //this.getStoreInfo();
    //this.getCategory();
    this.getAdvert();
    this.initDate();
    this.setData({
      categoryId: options.categoryId
    })
    this.getCategoryDetail(options.categoryId);
    this.getEvaluation(options.categoryId);
  },

  getAdvert: function () {
    var that = this;
    wx.request({
      url: app.globalData.domain + '/api/advert/list',
      data: {
        storeId: app.globalData.storeId
      },
      success: function (res) {
        that.setData({
          bannerList: res.data.advertList
        });
      }
    })
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function () {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {

  }
})