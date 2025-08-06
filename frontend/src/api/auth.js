import api from './index'

export const authApi = {
  // 登录
  login(credentials) {
    return api.post('/auth/login', credentials)
  },

  // 注册
  register(userData) {
    return api.post('/auth/register', userData)
  },

  // 退出登录
  logout() {
    return api.post('/auth/logout')
  },

  // 刷新Token
  refreshToken(refreshToken) {
    return api.post('/auth/refresh', { refreshToken })
  },

  // 获取当前用户信息
  getCurrentUser() {
    return api.get('/auth/me')
  },

  // 更新个人信息
  updateProfile(profileData) {
    return api.put('/auth/profile', profileData)
  },

  // 修改密码
  changePassword(passwordData) {
    return api.put('/auth/password', passwordData)
  },

  // 忘记密码
  forgotPassword(email) {
    return api.post('/auth/forgot-password', { email })
  },

  // 重置密码
  resetPassword(resetData) {
    return api.post('/auth/reset-password', resetData)
  }
}