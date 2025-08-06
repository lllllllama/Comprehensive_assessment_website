import { mount } from '@vue/test-utils'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { createRouter, createWebHistory } from 'vue-router'
import { createPinia, setActivePinia } from 'pinia'
import Dashboard from '@/views/Dashboard.vue'

// 模拟用户存储
const mockUserStore = {
  user: {
    username: '测试用户',
    role: 'STUDENT'
  }
}

vi.mock('@/stores/user', () => ({
  useUserStore: vi.fn(() => mockUserStore)
}))

// 创建路由
const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/applications', name: 'Applications' },
    { path: '/competitions', name: 'Competitions' },
    { path: '/leaderboard', name: 'Leaderboard' },
    { path: '/admin/users', name: 'AdminUsers' },
    { path: '/admin/applications', name: 'AdminApplications' },
    { path: '/admin/competitions', name: 'AdminCompetitions' },
    { path: '/admin/settings', name: 'AdminSettings' },
  ]
})

describe('Dashboard.vue - 不同用户角色测试', () => {
  let wrapper
  
  const mountDashboard = () => {
    wrapper = mount(Dashboard, {
      global: {
        plugins: [router],
        stubs: {
          SciFiNavbar: true
        }
      }
    })
  }

  beforeEach(() => {
    // 设置 Pinia
    const pinia = createPinia()
    setActivePinia(pinia)
  })

  it('管理员角色显示正确的统计卡片和模块', async () => {
    // 设置管理员角色
    mockUserStore.user.role = 'ADMIN'
    mountDashboard()
    
    // 检查欢迎信息
    expect(wrapper.find('.welcome-subtitle').text()).toContain('系统管理员控制台')
    
    // 检查统计卡片
    const statLabels = wrapper.findAll('.stat-card .stat-label').map(el => el.text())
    expect(statLabels).toContain('系统用户')
    expect(statLabels).toContain('待审申请')
    expect(statLabels).toContain('活跃竞赛')
    expect(statLabels).toContain('系统负载')
    
    // 检查模块
    const moduleTitles = wrapper.findAll('.module-card .module-title').map(el => el.text())
    expect(moduleTitles).toContain('用户管理')
    expect(moduleTitles).toContain('申请管理')
    expect(moduleTitles).toContain('竞赛管理')
    expect(moduleTitles).toContain('系统设置')
  })

  it('教师角色显示正确的统计卡片和模块', async () => {
    // 设置教师角色
    mockUserStore.user.role = 'TEACHER'
    mountDashboard()
    
    // 检查欢迎信息
    expect(wrapper.find('.welcome-subtitle').text()).toContain('教师工作台')
    
    // 检查统计卡片
    const statLabels = wrapper.findAll('.stat-card .stat-label').map(el => el.text())
    expect(statLabels).toContain('待审核')
    expect(statLabels).toContain('已完成')
    expect(statLabels).toContain('管理竞赛')
    expect(statLabels).toContain('指导学生')
    
    // 检查模块
    const moduleTitles = wrapper.findAll('.module-card .module-title').map(el => el.text())
    expect(moduleTitles).toContain('申请审核')
    expect(moduleTitles).toContain('竞赛管理')
    expect(moduleTitles).toContain('统计报告')
  })

  it('学生角色显示正确的统计卡片和模块', async () => {
    // 设置学生角色
    mockUserStore.user.role = 'STUDENT'
    mountDashboard()
    
    // 检查欢迎信息
    expect(wrapper.find('.welcome-subtitle').text()).toContain('学生门户')
    
    // 检查统计卡片
    const statLabels = wrapper.findAll('.stat-card .stat-label').map(el => el.text())
    expect(statLabels).toContain('我的申请')
    expect(statLabels).toContain('已通过')
    expect(statLabels).toContain('参与竞赛')
    expect(statLabels).toContain('排名')
    
    // 检查模块
    const moduleTitles = wrapper.findAll('.module-card .module-title').map(el => el.text())
    expect(moduleTitles).toContain('我的申请')
    expect(moduleTitles).toContain('竞赛信息')
    expect(moduleTitles).toContain('排行榜')
  })
})