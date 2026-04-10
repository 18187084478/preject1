Page({
  data: {
    materials: [
      {
        id: 1,
        title: '2024考研政治冲刺背诵手册',
        category: '政治',
        viewTime: '2024-04-10 14:30'
      },
      {
        id: 2,
        title: '考研英语历年真题解析',
        category: '英语',
        viewTime: '2024-04-09 10:15'
      },
      {
        id: 3,
        title: '高等数学基础知识点总结',
        category: '数学',
        viewTime: '2024-04-08 16:45'
      }
    ]
  },
  
  onLoad: function() {
    this.loadHistory()
  },
  
  loadHistory: function() {
    wx.showLoading({ title: '加载中...' })
    
    // 模拟网络请求
    setTimeout(() => {
      wx.hideLoading()
    }, 1000)
  },
  
  goToDetail: function(e) {
    const materialId = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/detail/detail?id=${materialId}`
    })
  },
  
  clearHistory: function() {
    wx.showModal({
      title: '清空历史',
      content: '确定要清空浏览历史吗？',
      success: (res) => {
        if (res.confirm) {
          this.setData({ materials: [] })
          wx.showToast({ title: '历史已清空' })
        }
      }
    })
  }
})