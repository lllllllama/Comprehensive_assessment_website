import { mount } from '@vue/test-utils'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { createRouter, createWebHistory } from 'vue-router'
import { createPinia, setActivePinia } from 'pinia'
import Dashboard from '@/views/Dashboard.vue'
import SciFiNavbar from '@/components/SciFiNavbar.vue'
import { ElMessage } from 'element-plus'

// 模拟 Element Plus 的 ElMessage
vi.mock('element-plus', () => ({
  ElMessage: {
    success: vi.fn()
  }
}))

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
    { path: '/admin/users', name: 'AdminUsers' },
    { path: '/admin/applications', name: 'AdminApplications' },
    { path: '/admin/competitions', name: 'AdminCompetitions' },
    { path: '/admin/settings', name: 'AdminSettings' },
  ]
})

describe('Dashboard.vue', () => {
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
          SciFiNavbar: true // 存根导航栏组件
        }
      }
    })
  })

  it('正确渲染仪表盘组件', () => {
    expect(wrapper.find('.sci-fi-dashboard').exists()).toBe(true)
    expect(wrapper.find('.welcome-banner').exists()).toBe(true)
    expect(wrapper.find('.stats-grid').exists()).toBe(true)
    expect(wrapper.find('.modules-grid').exists()).toBe(true)
    expect(wrapper.find('.recent-activity').exists()).toBe(true)
  })

  it('显示正确的用户欢迎信息', () => {
    expect(wrapper.find('.welcome-title').text()).toContain('测试用户')
    expect(wrapper.find('.welcome-subtitle').text()).toContain('学生门户')
  })

  it('根据学生角色显示正确的统计卡片', () => {
    const statCards = wrapper.findAll('.stat-card')
    expect(statCards.length).toBe(4)
    
    // 检查学生角色的统计卡片标签
    const labels = statCards.map(card => card.find('.stat-label').text())
    expect(labels).toContain('我的申请')
    expect(labels).toContain('已通过')
    expect(labels).toContain('参与竞赛')
    expect(labels).toContain('排名')
  })

  it('根据学生角色显示正确的功能模块', () => {
    const moduleCards = wrapper.findAll('.module-card')
    expect(moduleCards.length).toBe(3)
    
    // 检查学生角色的模块标题
    const titles = moduleCards.map(card => card.find('.module-title').text())
    expect(titles).toContain('我的申请')
    expect(titles).toContain('竞赛信息')
    expect(titles).toContain('排行榜')
  })

  it('显示最近活动列表', () => {
    const timelineItems = wrapper.findAll('.timeline-item')
    expect(timelineItems.length).toBeGreaterThan(0)
  })

  it('点击刷新按钮时调用刷新活动方法', async () => {
    await wrapper.find('.control-btn').trigger('click')
    expect(ElMessage.success).toHaveBeenCalled()
  })

  it('点击统计卡片时导航到正确的路由', async () => {
    const routerPushSpy = vi.spyOn(router, 'push')
    
    // 点击第一个统计卡片（我的申请）
    await wrapper.findAll('.stat-card')[0].trigger('click')
    expect(routerPushSpy).toHaveBeenCalledWith('/applications')
  })

  it('点击功能模块时导航到正确的路由', async () => {
    const routerPushSpy = vi.spyOn(router, 'push')
    
    // 点击第一个模块卡片（我的申请）
    await wrapper.findAll('.module-card')[0].trigger('click')
    expect(routerPushSpy).toHaveBeenCalledWith('/applications')
  })
})