import api from './index'

export const applicationApi = {
  // 获取申请列表
  getApplications(params) {
    return api.get('/applications', { params })
  },

  // 获取申请详情
  getApplication(id) {
    return api.get(`/applications/${id}`)
  },

  // 创建申请
  createApplication(data) {
    return api.post('/applications', data)
  },

  // 更新申请
  updateApplication(id, data) {
    return api.put(`/applications/${id}`, data)
  },

  // 删除申请
  deleteApplication(id) {
    return api.delete(`/applications/${id}`)
  },

  // 下载文件
  downloadFile(applicationId, fileId) {
    return api.get(`/applications/${applicationId}/files/${fileId}`, {
      responseType: 'blob'
    })
  }
}