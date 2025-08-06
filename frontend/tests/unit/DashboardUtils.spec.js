import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'
import { createRouter, createWebHistory } from 'vue-router'
import { createPinia, setActivePinia } from 'pinia'
import Dashboard from '@/views/Dashboard.vue'

// 模拟用户存储
vi.mock('@/stores/user', () => ({
  useUserStore: vi.fn(() => ({
    user: {
      username: '测试用户',
      role: 'STUDENT'
    }
  }))
}))

// 创建路由
const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/applications', name: 'Applications' },
    { path: '/competitions', name: 'Competitions' },
    { path: '/leaderboard', name: 'Leaderboard' },
  ]
})

describe('Dashboard.vue - 工具函数测试', () => {
  let wrapper
  
  beforeEach(() => {
    // 设置 Pinia
    const pinia = createPinia()
    setActivePinia(pinia)
    
    // 挂载组件
    wrapper = mount(Dashboard, {
      global: {
        plugins: [router],
        stubs: {
          SciFiNavbar: true
        }
      }
    })
  })

  it('formatTime 函数正确格式化时间', async () => {
    // 获取组件实例
    const vm = wrapper.vm
    
    // 测试不同时间间隔的格式化
    const now = new Date()
    
    // 刚刚（不到1分钟）
    const justNow = new Date(now - 30 * 1000) // 30秒前
    expect(vm.formatTime(justNow)).toBe('刚刚')
    
    // 分钟前
    const minutesAgo = new Date(now - 10 * 60 * 1000) // 10分钟前
    expect(vm.formatTime(minutesAgo)).toBe('10分钟前')
    
    // 小时前
    const hoursAgo = new Date(now - 3 * 60 * 60 * 1000) // 3小时前
    expect(vm.formatTime(hoursAgo)).toBe('3小时前')
    
    // 天前（显示日期）
    const daysAgo = new Date(now - 2 * 24 * 60 * 60 * 1000) // 2天前
    expect(vm.formatTime(daysAgo)).toBe(daysAgo.toLocaleDateString('zh-CN'))
  })

  it('navigateToDetail 函数正确导航到指定路由', async () => {
    const routerPushSpy = vi.spyOn(router, 'push')
    
    // 获取组件实例
    const vm = wrapper.vm
    
    // 测试导航函数
    vm.navigateToDetail('/applications')
    expect(routerPushSpy).toHaveBeenCalledWith('/applications')
    
    // 测试空路由
    routerPushSpy.mockClear()
    vm.navigateToDetail(null)
    expect(routerPushSpy).not.toHaveBeenCalled()
  })

  it('navigateToModule 函数正确导航到指定路由', async () => {
    const routerPushSpy = vi.spyOn(router, 'push')
    
    // 获取组件实例
    const vm = wrapper.vm
    
    // 测试导航函数
    vm.navigateToModule('/competitions')
    expect(routerPushSpy).toHaveBeenCalledWith('/competitions')
    
    // 测试空路由
    routerPushSpy.mockClear()
    vm.navigateToModule(undefined)
    expect(routerPushSpy).not.toHaveBeenCalled()
  })
})