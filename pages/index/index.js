Page({
  data: {
    categories: [
      { id: 1, name: '政治', icon: '📚' },
      { id: 2, name: '英语', icon: '🌍' },
      { id: 3, name: '数学', icon: '🔢' },
      { id: 4, name: '专业课', icon: '🎓' },
      { id: 5, name: '真题', icon: '📝' },
      { id: 6, name: '笔记', icon: '✏️' },
      { id: 7, name: '视频', icon: '🎥' },
      { id: 8, name: '其他', icon: '📦' }
    ],
    materials: [
      {
        id: 1,
        title: '2024考研政治冲刺背诵手册',
        category: '政治',
        views: 1234,
        author: '考研君',
        avatar: 'https://via.placeholder.com/100',
        score: 4.8
      },
      {
        id: 2,
        title: '考研英语历年真题解析（2010-2023）',
        category: '英语',
        views: 2345,
        author: '英语达人',
        avatar: 'https://via.placeholder.com/100',
        score: 4.9
      },
      {
        id: 3,
        title: '高等数学基础知识点总结',
        category: '数学',
        views: 1890,
        author: '数学大师',
        avatar: 'https://via.placeholder.com/100',
        score: 4.7
      }
    ]
  },
  
  onLoad: function() {
    // 页面加载时获取数据
    this.loadMaterials()
  },
  
  loadMaterials: function() {
    // 模拟从服务器获取数据
    wx.showLoading({ title: '加载中...' })
    
    // 模拟网络请求延迟
    setTimeout(() => {
      wx.hideLoading()
    }, 1000)
  },
  
  goToSearch: function() {
    wx.navigateTo({
      url: '/pages/search/search'
    })
  },
  
  goToCategory: function(e) {
    const categoryId = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/category/category?id=${categoryId}`
    })
  },
  
  goToDetail: function(e) {
    const materialId = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/detail/detail?id=${materialId}`
    })
  },
  
  loadMore: function() {
    // 加载更多资料
    wx.showLoading({ title: '加载更多...' })
    
    // 模拟加载更多数据
    setTimeout(() => {
      wx.hideLoading()
      wx.showToast({ title: '已加载全部' })
    }, 1000)
  }
})