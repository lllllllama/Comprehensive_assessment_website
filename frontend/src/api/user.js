import api from './index'

export const userApi = {
  // 获取所有用户（管理员）
  getAllUsers(params = {}) {
    return api.get('/users', { params })
  },

  // 获取用户详情
  getUserById(id) {
    return api.get(`/users/${id}`)
  },

  // 更新用户状态
  updateUserStatus(id, status) {
    return api.put(`/users/${id}/status`, { status })
  },

  // 更新用户角色
  updateUserRole(id, role) {
    return api.put(`/users/${id}/role`, { role })
  },

  // 重置用户密码
  resetUserPassword(id) {
    return api.put(`/users/${id}/reset-password`)
  },

  // 删除用户
  deleteUser(id) {
    return api.delete(`/users/${id}`)
  },

  // 获取用户统计信息
  getUserStats() {
    return api.get('/users/stats')
  },

  // 批量导入用户
  batchImportUsers(data) {
    return api.post('/users/batch-import', data)
  }
}