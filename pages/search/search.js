Page({
  data: {
    keyword: '',
    history: [],
    hotKeywords: ['考研政治', '考研英语', '考研数学', '专业课真题', '考研笔记', '考研视频'],
    results: []
  },
  
  onLoad: function() {
    // 加载搜索历史
    this.loadHistory()
  },
  
  loadHistory: function() {
    const history = wx.getStorageSync('searchHistory') || []
    this.setData({ history })
  },
  
  onInput: function(e) {
    this.setData({ keyword: e.detail.value })
  },
  
  search: function() {
    const keyword = this.data.keyword.trim()
    if (!keyword) return
    
    // 保存搜索历史
    this.saveHistory(keyword)
    
    // 执行搜索
    this.doSearch(keyword)
  },
  
  searchHistory: function(e) {
    const keyword = e.currentTarget.dataset.keyword
    this.setData({ keyword })
    this.doSearch(keyword)
  },
  
  searchHot: function(e) {
    const keyword = e.currentTarget.dataset.keyword
    this.setData({ keyword })
    this.saveHistory(keyword)
    this.doSearch(keyword)
  },
  
  doSearch: function(keyword) {
    wx.showLoading({ title: '搜索中...' })
    
    // 模拟搜索结果
    setTimeout(() => {
      const mockResults = [
        {
          id: 1,
          title: `${keyword}资料1`,
          category: '政治',
          views: 1234,
          author: '考研君',
          avatar: 'https://via.placeholder.com/100',
          score: 4.8
        },
        {
          id: 2,
          title: `${keyword}资料2`,
          category: '英语',
          views: 2345,
          author: '考研达人',
          avatar: 'https://via.placeholder.com/100',
          score: 4.9
        }
      ]
      
      this.setData({ results: mockResults })
      wx.hideLoading()
    }, 1000)
  },
  
  saveHistory: function(keyword) {
    let history = wx.getStorageSync('searchHistory') || []
    // 移除重复项
    history = history.filter(item => item !== keyword)
    // 添加到开头
    history.unshift(keyword)
    // 限制历史记录数量
    if (history.length > 10) {
      history = history.slice(0, 10)
    }
    wx.setStorageSync('searchHistory', history)
    this.setData({ history })
  },
  
  clearHistory: function() {
    wx.removeStorageSync('searchHistory')
    this.setData({ history: [] })
  },
  
  goToDetail: function(e) {
    const materialId = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/detail/detail?id=${materialId}`
    })
  }
})