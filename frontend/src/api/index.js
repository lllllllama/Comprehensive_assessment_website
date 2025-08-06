import axios from 'axios'
import { useUserStore } from '@/stores/user'
import { ElMessage } from 'element-plus'
import router from '@/router'

// 创建axios实例
const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 请求拦截器
api.interceptors.request.use(
  (config) => {
    const userStore = useUserStore()
    if (userStore.token) {
      config.headers.Authorization = `Bearer ${userStore.token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
api.interceptors.response.use(
  (response) => {
    return response
  },
  async (error) => {
    const userStore = useUserStore()
    
    if (error.response?.status === 401) {
      // Token过期，尝试刷新
      if (userStore.refreshToken) {
        try {
          const response = await axios.post('/api/auth/refresh', {
            refreshToken: userStore.refreshToken
          })
          userStore.setAuth(response.data)
          // 重新发送原请求
          return api.request(error.config)
        } catch (refreshError) {
          userStore.clearAuth()
          router.push('/login')
          ElMessage.error('登录已过期，请重新登录')
        }
      } else {
        userStore.clearAuth()
        router.push('/login')
        ElMessage.error('请先登录')
      }
    } else if (error.response?.status === 403) {
      ElMessage.error('权限不足')
    } else if (error.response?.status >= 500) {
      ElMessage.error('服务器错误，请稍后重试')
    }
    
    return Promise.reject(error)
  }
)

export default api