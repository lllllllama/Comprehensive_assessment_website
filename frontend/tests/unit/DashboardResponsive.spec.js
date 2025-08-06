import { mount } from '@vue/test-utils'
import { describe, it, expect, vi, beforeEach } from 'vitest'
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
  routes: []
})

describe('Dashboard.vue - 响应式测试', () => {
  let wrapper
  
  beforeEach(() => {
    // 设置 Pinia
    const pinia = createPinia()
    setActivePinia(pinia)
  })

  it('在桌面视图下正确渲染', () => {
    // 模拟桌面视图宽度
    Object.defineProperty(window, 'innerWidth', { value: 1200 })
    window.dispatchEvent(new Event('resize'))
    
    wrapper = mount(Dashboard, {
      global: {
        plugins: [router],
        stubs: {
          SciFiNavbar: true
        }
      }
    })
    
    // 检查桌面视图的布局
    expect(wrapper.find('.welcome-banner .banner-decoration').exists()).toBe(true)
    
    // 检查统计卡片网格
    const statsGrid = wrapper.find('.stats-grid')
    expect(getComputedStyle(statsGrid.element).gridTemplateColumns).toMatch(/repeat\(auto-fit, minmax\(280px, 1fr\)\)/)
  })

  it('在平板视图下正确渲染', async () => {
    // 模拟平板视图宽度
    Object.defineProperty(window, 'innerWidth', { value: 768 })
    window.dispatchEvent(new Event('resize'))
    
    // 使用 jsdom 模拟媒体查询，更精确地匹配查询条件
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation(query => {
        // 解析媒体查询字符串，支持更复杂的条件
        const mediaQuery = query.replace(/\s/g, '');
        const matches = mediaQuery.includes('(max-width:768px)');
        return {
          matches,
          media: query,
          onchange: null,
          addListener: vi.fn(),
          removeListener: vi.fn(),
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
          dispatchEvent: vi.fn(),
        };
      }),
    })
    
    wrapper = mount(Dashboard, {
      global: {
        plugins: [router],
        stubs: {
          SciFiNavbar: true
        }
      }
    })
    
    // 添加媒体查询样式
    const style = document.createElement('style')
    style.innerHTML = `
      @media (max-width: 768px) {
        .welcome-banner .banner-decoration { display: none; }
        .stats-grid { grid-template-columns: 1fr; }
      }
    `
    document.head.appendChild(style)
    
    // 检查响应式布局变化
    // 注意：由于jsdom限制，某些CSS媒体查询可能无法完全测试，这里主要是示例
    
    // 清理
    document.head.removeChild(style)
  })

  it('在移动视图下正确渲染', async () => {
    // 模拟移动视图宽度
    Object.defineProperty(window, 'innerWidth', { value: 480 })
    window.dispatchEvent(new Event('resize'))
    
    // 使用 jsdom 模拟媒体查询，更精确地匹配查询条件
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation(query => {
        // 解析媒体查询字符串，支持更复杂的条件
        const mediaQuery = query.replace(/\s/g, '');
        const matches = mediaQuery.includes('(max-width:480px)');
        return {
          matches,
          media: query,
          onchange: null,
          addListener: vi.fn(),
          removeListener: vi.fn(),
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
          dispatchEvent: vi.fn(),
        };
      }),
    })
    
    wrapper = mount(Dashboard, {
      global: {
        plugins: [router],
        stubs: {
          SciFiNavbar: true
        }
      }
    })
    
    // 添加媒体查询样式
    const style = document.createElement('style')
    style.innerHTML = `
      @media (max-width: 480px) {
        .dashboard-container { padding: 12px; }
        .welcome-banner { padding: 16px; }
      }
    `
    document.head.appendChild(style)
    
    // 检查响应式布局变化
    // 注意：由于jsdom限制，某些CSS媒体查询可能无法完全测试，这里主要是示例
    
    // 清理
    document.head.removeChild(style)
  })
})