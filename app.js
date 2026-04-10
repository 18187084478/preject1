App({
  onLaunch: function() {
    // 初始化云开发环境
    wx.cloud.init({
      env: 'your-cloud-env-id'
    })
    
    // 检查用户登录状态
    this.checkLoginStatus()
  },
  
  checkLoginStatus: function() {
    wx.getSetting({
      success: res => {
        if (res.authSetting['scope.userInfo']) {
          // 已授权，获取用户信息
          wx.getUserInfo({
            success: res => {
              this.globalData.userInfo = res.userInfo
            }
          })
        }
      }
    })
  },
  
  globalData: {
    userInfo: null,
    baseUrl: 'https://api.example.com'
  }
})