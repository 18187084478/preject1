Page({
  data: {
    materials: [
      {
        id: 1,
        title: '2024考研政治冲刺背诵手册',
        category: '政治',
        views: 1234,
        uploadTime: '2024-04-01'
      },
      {
        id: 2,
        title: '考研英语历年真题解析',
        category: '英语',
        views: 2345,
        uploadTime: '2024-03-28'
      }
    ]
  },
  
  onLoad: function() {
    this.loadUploads()
  },
  
  loadUploads: function() {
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
  
  editMaterial: function(e) {
    const materialId = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/upload/upload?id=${materialId}`
    })
  },
  
  deleteMaterial: function(e) {
    const materialId = e.currentTarget.dataset.id
    wx.showModal({
      title: '删除确认',
      content: '确定要删除这个资料吗？',
      success: (res) => {
        if (res.confirm) {
          // 模拟删除操作
          const newMaterials = this.data.materials.filter(item => item.id !== materialId)
          this.setData({ materials: newMaterials })
          wx.showToast({ title: '删除成功' })
        }
      }
    })
  }
})