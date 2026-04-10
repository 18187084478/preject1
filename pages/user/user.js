Page({
  data: {
    userInfo: {}
  },
  
  onLoad: function() {
    // 获取全局用户信息
    const app = getApp()
    if (app.globalData.userInfo) {
      this.setData({
        userInfo: app.globalData.userInfo
      })
    }
  },
  
  getUserInfo: function() {
    wx.getUserProfile({
      desc: '用于完善用户资料',
      success: (res) => {
        this.setData({
          userInfo: res.userInfo
        })
        // 更新全局用户信息
        getApp().globalData.userInfo = res.userInfo
      },
      fail: (err) => {
        console.log('获取用户信息失败', err)
      }
    })
  },
  
  goToUploads: function() {
    wx.navigateTo({
      url: '/pages/uploads/uploads'
    })
  },
  
  goToFavorites: function() {
    wx.navigateTo({
      url: '/pages/favorites/favorites'
    })
  },
  
  goToHistory: function() {
    wx.navigateTo({
      url: '/pages/history/history'
    })
  },
  
  goToSettings: function() {
    wx.navigateTo({
      url: '/pages/settings/settings'
    })
  },
  
  showAbout: function() {
    wx.showModal({
      title: '关于我们',
      content: '考研资料共享小程序是一个为考研学子提供资料分享的平台，希望能帮助大家顺利备考。',
      showCancel: false
    })
  },
  
  logout: function() {
    wx.showModal({
      title: '退出登录',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          // 清除用户信息
          this.setData({
            userInfo: {}
          })
          getApp().globalData.userInfo = null
          wx.showToast({ title: '已退出登录' })
        }
      }
    })
  }
})