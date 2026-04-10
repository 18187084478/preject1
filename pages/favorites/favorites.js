Page({
  data: {
    materials: [
      {
        id: 1,
        title: '2024考研政治冲刺背诵手册',
        category: '政治',
        views: 1234,
        author: '考研君',
        avatar: 'https://via.placeholder.com/100'
      },
      {
        id: 3,
        title: '高等数学基础知识点总结',
        category: '数学',
        views: 1890,
        author: '数学大师',
        avatar: 'https://via.placeholder.com/100'
      }
    ]
  },
  
  onLoad: function() {
    this.loadFavorites()
  },
  
  loadFavorites: function() {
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
  
  removeFavorite: function(e) {
    const materialId = e.currentTarget.dataset.id
    const newMaterials = this.data.materials.filter(item => item.id !== materialId)
    this.setData({ materials: newMaterials })
    wx.showToast({ title: '取消收藏成功' })
  }
})