import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authApi } from '@/api/auth'
import { ElMessage } from 'element-plus'

export const useUserStore = defineStore('user', () => {
  // 状态
  const user = ref(null)
  const token = ref(localStorage.getItem('token') || '')
  const refreshToken = ref(localStorage.getItem('refreshToken') || '')

  // 计算属性
  const isAuthenticated = computed(() => !!token.value && !!user.value)
  const isAdmin = computed(() => user.value?.role === 'ADMIN')
  const isTeacher = computed(() => user.value?.role === 'TEACHER')
  const isStudent = computed(() => user.value?.role === 'STUDENT')

  // 方法
  const setAuth = (authData) => {
    user.value = authData.user
    token.value = authData.token
    refreshToken.value = authData.refreshToken
    
    localStorage.setItem('token', authData.token)
    localStorage.setItem('refreshToken', authData.refreshToken)
  }

  const clearAuth = () => {
    user.value = null
    token.value = ''
    refreshToken.value = ''
    
    localStorage.removeItem('token')
    localStorage.removeItem('refreshToken')
  }

  const login = async (credentials) => {
    try {
      const response = await authApi.login(credentials)
      setAuth(response.data)
      ElMessage.success('登录成功')
      return response.data
    } catch (error) {
      ElMessage.error(error.response?.data?.message || '登录失败')
      throw error
    }
  }

  const register = async (userData) => {
    try {
      const response = await authApi.register(userData)
      ElMessage.success('注册成功，请登录')
      return response.data
    } catch (error) {
      ElMessage.error(error.response?.data?.message || '注册失败')
      throw error
    }
  }

  const logout = async () => {
    try {
      await authApi.logout()
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      clearAuth()
      ElMessage.success('已退出登录')
    }
  }

  const checkAuth = async () => {
    if (!token.value) return false

    try {
      const response = await authApi.getCurrentUser()
      user.value = response.data
      return true
    } catch (error) {
      clearAuth()
      return false
    }
  }

  const updateProfile = async (profileData) => {
    try {
      const response = await authApi.updateProfile(profileData)
      user.value = { ...user.value, ...response.data }
      ElMessage.success('个人信息更新成功')
      return response.data
    } catch (error) {
      ElMessage.error(error.response?.data?.message || '更新失败')
      throw error
    }
  }

  const changePassword = async (passwordData) => {
    try {
      await authApi.changePassword(passwordData)
      ElMessage.success('密码修改成功')
    } catch (error) {
      ElMessage.error(error.response?.data?.message || '密码修改失败')
      throw error
    }
  }

  return {
    // 状态
    user,
    token,
    refreshToken,
    
    // 计算属性
    isAuthenticated,
    isAdmin,
    isTeacher,
    isStudent,
    
    // 方法
    setAuth,
    clearAuth,
    login,
    register,
    logout,
    checkAuth,
    updateProfile,
    changePassword
  }
})