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
    currentCategory: 1,
    currentCategoryName: '政治',
    materials: []
  },
  
  onLoad: function(options) {
    // 如果有传入分类ID，则切换到对应分类
    if (options.id) {
      this.setData({
        currentCategory: parseInt(options.id)
      })
    }
    this.loadCategoryName()
    this.loadMaterials()
  },
  
  loadCategoryName: function() {
    const category = this.data.categories.find(cat => cat.id === this.data.currentCategory)
    if (category) {
      this.setData({
        currentCategoryName: category.name
      })
    }
  },
  
  loadMaterials: function() {
    wx.showLoading({ title: '加载中...' })
    
    // 模拟根据分类获取资料
    setTimeout(() => {
      const mockMaterials = [
        {
          id: 1,
          title: `${this.data.currentCategoryName}资料1`,
          category: this.data.currentCategoryName,
          views: 1234,
          author: '考研君',
          avatar: 'https://via.placeholder.com/100',
          score: 4.8
        },
        {
          id: 2,
          title: `${this.data.currentCategoryName}资料2`,
          category: this.data.currentCategoryName,
          views: 2345,
          author: '考研达人',
          avatar: 'https://via.placeholder.com/100',
          score: 4.9
        }
      ]
      
      this.setData({
        materials: mockMaterials
      })
      
      wx.hideLoading()
    }, 1000)
  },
  
  switchCategory: function(e) {
    const categoryId = e.currentTarget.dataset.id
    this.setData({
      currentCategory: categoryId
    })
    this.loadCategoryName()
    this.loadMaterials()
  },
  
  goToDetail: function(e) {
    const materialId = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/detail/detail?id=${materialId}`
    })
  }
})