import api from './index'

export const fileApi = {
  // 上传单个文件
  uploadFile(formData) {
    return api.post('/files/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
  },

  // 批量上传文件
  batchUploadFiles(formData) {
    return api.post('/files/batch-upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
  },

  // 下载文件
  downloadFile(id) {
    return api.get(`/files/download/${id}`, {
      responseType: 'blob'
    })
  },

  // 预览文件
  previewFile(id) {
    return api.get(`/files/preview/${id}`, {
      responseType: 'blob'
    })
  },

  // 获取文件信息
  getFileInfo(id) {
    return api.get(`/files/${id}`)
  },

  // 删除文件
  deleteFile(id) {
    return api.delete(`/files/${id}`)
  },

  // 获取申请相关的文件列表
  getApplicationFiles(applicationId) {
    return api.get(`/files/application/${applicationId}`)
  },

  // 获取我的文件列表
  getMyFiles() {
    return api.get('/files/my')
  },

  // 获取文件预览URL
  getPreviewUrl(id) {
    return `/api/files/preview/${id}`
  },

  // 获取文件下载URL
  getDownloadUrl(id) {
    return `/api/files/download/${id}`
  }
}