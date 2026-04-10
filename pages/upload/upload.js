Page({
  data: {
    categories: ['政治', '英语', '数学', '专业课', '真题', '笔记', '视频', '其他'],
    categoryIndex: 0,
    filePath: '',
    fileName: '',
    coverImage: ''
  },
  
  bindCategoryChange: function(e) {
    this.setData({
      categoryIndex: e.detail.value
    })
  },
  
  chooseFile: function() {
    wx.chooseMessageFile({
      count: 1,
      type: 'file',
      success: (res) => {
        const tempFilePaths = res.tempFiles[0]
        this.setData({
          filePath: tempFilePaths.path,
          fileName: tempFilePaths.name
        })
      }
    })
  },
  
  chooseImage: function() {
    wx.chooseImage({
      count: 1,
      sizeType: ['original', 'compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        this.setData({
          coverImage: res.tempFilePaths[0]
        })
      }
    })
  },
  
  uploadMaterial: function(e) {
    const formData = e.detail.value
    
    if (!this.data.filePath) {
      wx.showToast({ title: '请选择文件', icon: 'none' })
      return
    }
    
    wx.showLoading({ title: '上传中...' })
    
    // 模拟上传过程
    setTimeout(() => {
      wx.hideLoading()
      wx.showToast({ title: '上传成功' })
      
      // 重置表单
      this.setData({
        categoryIndex: 0,
        filePath: '',
        fileName: '',
        coverImage: ''
      })
      
      // 跳转到首页
      wx.navigateBack()
    }, 2000)
  }
})