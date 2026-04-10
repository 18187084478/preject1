Page({
  data: {
    material: {
      id: 1,
      title: '2024考研政治冲刺背诵手册',
      category: '政治',
      views: 1234,
      score: 4.8,
      description: '本资料包含2024年考研政治的重要知识点和考点总结，是冲刺阶段的必备资料。内容涵盖马克思主义基本原理、毛泽东思想和中国特色社会主义理论体系、中国近现代史纲要、思想道德修养与法律基础、形势与政策以及当代世界经济与政治等多个部分。',
      author: '考研君',
      avatar: 'https://via.placeholder.com/100',
      uploadTime: '2024-04-01'
    },
    isCollected: false,
    comments: [
      {
        id: 1,
        author: '考研学子1',
        avatar: 'https://via.placeholder.com/100',
        content: '资料非常好，对我的复习帮助很大！',
        time: '2024-04-02'
      },
      {
        id: 2,
        author: '考研学子2',
        avatar: 'https://via.placeholder.com/100',
        content: '感谢分享，内容很全面',
        time: '2024-04-03'
      }
    ],
    commentContent: ''
  },
  
  onLoad: function(options) {
    const materialId = options.id
    // 模拟根据ID获取资料详情
    this.loadMaterialDetail(materialId)
  },
  
  loadMaterialDetail: function(id) {
    wx.showLoading({ title: '加载中...' })
    
    // 模拟网络请求
    setTimeout(() => {
      wx.hideLoading()
    }, 1000)
  },
  
  downloadMaterial: function() {
    wx.showLoading({ title: '下载中...' })
    
    // 模拟下载过程
    setTimeout(() => {
      wx.hideLoading()
      wx.showToast({ title: '下载成功' })
    }, 2000)
  },
  
  previewMaterial: function() {
    // 模拟预览资料
    wx.showLoading({ title: '加载预览...' })
    
    setTimeout(() => {
      wx.hideLoading()
      // 这里可以根据文件类型调用不同的预览方法
      wx.showModal({
        title: '资料预览',
        content: '预览功能已触发，实际项目中会根据文件类型调用相应的预览API',
        showCancel: false
      })
    }, 1000)
  },
  
  collectMaterial: function() {
    this.setData({
      isCollected: !this.data.isCollected
    })
    wx.showToast({ 
      title: this.data.isCollected ? '收藏成功' : '取消收藏',
      icon: 'success'
    })
  },
  
  onCommentInput: function(e) {
    this.setData({ commentContent: e.detail.value })
  },
  
  submitComment: function() {
    const content = this.data.commentContent.trim()
    if (!content) {
      wx.showToast({ title: '请输入评论内容', icon: 'none' })
      return
    }
    
    // 模拟发表评论
    const newComment = {
      id: this.data.comments.length + 1,
      author: '我',
      avatar: 'https://via.placeholder.com/100',
      content: content,
      time: new Date().toISOString().split('T')[0]
    }
    
    this.setData({
      comments: [newComment, ...this.data.comments],
      commentContent: ''
    })
    
    wx.showToast({ title: '评论成功', icon: 'success' })
  }
})