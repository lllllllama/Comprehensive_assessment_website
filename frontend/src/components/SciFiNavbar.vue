<template>
  <nav class="sci-fi-navbar">
    <div class="navbar-container">
      <!-- 品牌标识 -->
      <div class="navbar-brand">
        <div class="brand-icon">
          <div class="icon-core"></div>
          <div class="icon-ring"></div>
        </div>
        <span class="brand-text">学生评价系统</span>
      </div>
      
      <!-- 导航菜单 -->
      <div class="navbar-nav">
        <div 
          v-for="item in navItems" 
          :key="item.path"
          class="nav-item"
          :class="{ active: isActive(item.path) }"
          @click="navigateTo(item.path)"
        >
          <div class="nav-link">
            <i :class="item.icon"></i>
            <span>{{ item.name }}</span>
            <div class="nav-glow"></div>
          </div>
        </div>
      </div>
      
      <!-- 用户信息 -->
      <div class="navbar-user">
        <div class="user-info" @click="toggleUserMenu">
          <div class="user-avatar">
            <div class="avatar-ring"></div>
            <span>{{ userInitial }}</span>
          </div>
          <div class="user-details">
            <div class="user-name">{{ userStore.user?.username }}</div>
            <div class="user-role">{{ getRoleText(userStore.user?.role) }}</div>
          </div>
          <i class="dropdown-icon" :class="{ rotated: showUserMenu }"></i>
        </div>
        
        <!-- 用户菜单 -->
        <transition name="menu-fade">
          <div v-if="showUserMenu" class="user-menu">
            <div class="menu-item" @click="goToProfile">
              <i class="icon-profile"></i>
              <span>个人资料</span>
            </div>
            <div class="menu-item" @click="goToSettings">
              <i class="icon-settings"></i>
              <span>系统设置</span>
            </div>
            <div class="menu-divider"></div>
            <div class="menu-item logout" @click="handleLogout">
              <i class="icon-logout"></i>
              <span>退出系统</span>
            </div>
          </div>
        </transition>
      </div>
    </div>
    
    <!-- 状态栏 -->
    <div class="status-bar">
      <div class="status-item">
        <div class="status-dot online"></div>
        <span>系统在线</span>
      </div>
      <div class="status-item">
        <div class="status-dot"></div>
        <span>{{ currentTime }}</span>
      </div>
      <div class="status-item">
        <div class="status-dot"></div>
        <span>用户: {{ userStore.user?.username }}</span>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { ElMessage, ElMessageBox } from 'element-plus'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const showUserMenu = ref(false)
const currentTime = ref('')

// 计算用户名首字母
const userInitial = computed(() => {
  return userStore.user?.username?.charAt(0).toUpperCase() || 'U'
})

// 导航菜单项
const navItems = computed(() => {
  const role = userStore.user?.role
  const baseItems = [
    { name: '控制台', path: '/dashboard', icon: 'icon-dashboard' }
  ]
  
  if (role === 'STUDENT') {
    return [
      ...baseItems,
      { name: '我的申请', path: '/applications', icon: 'icon-applications' },
      { name: '竞赛信息', path: '/competitions', icon: 'icon-competitions' },
      { name: '排行榜', path: '/leaderboard', icon: 'icon-leaderboard' }
    ]
  } else if (role === 'TEACHER') {
    return [
      ...baseItems,
      { name: '申请审核', path: '/applications', icon: 'icon-review' },
      { name: '竞赛管理', path: '/competitions', icon: 'icon-competitions' },
      { name: '统计报告', path: '/statistics', icon: 'icon-statistics' }
    ]
  } else if (role === 'ADMIN') {
    return [
      { name: '管理面板', path: '/admin', icon: 'icon-admin' },
      { name: '用户管理', path: '/admin/users', icon: 'icon-users' },
      { name: '申请管理', path: '/admin/applications', icon: 'icon-applications' },
      { name: '竞赛管理', path: '/admin/competitions', icon: 'icon-competitions' },
      { name: '系统设置', path: '/admin/settings', icon: 'icon-settings' }
    ]
  }
  
  return baseItems
})

// 判断是否为当前路由
const isActive = (path) => {
  return route.path === path || route.path.startsWith(path + '/')
}

// 导航到指定路径
const navigateTo = (path) => {
  if (path !== route.path) {
    router.push(path)
  }
}

// 获取角色文本
const getRoleText = (role) => {
  const roleMap = {
    'ADMIN': '系统管理员',
    'TEACHER': '教师',
    'STUDENT': '学生'
  }
  return roleMap[role] || '未知角色'
}

// 切换用户菜单
const toggleUserMenu = () => {
  showUserMenu.value = !showUserMenu.value
}

// 跳转到个人资料
const goToProfile = () => {
  showUserMenu.value = false
  router.push('/profile')
}

// 跳转到设置
const goToSettings = () => {
  showUserMenu.value = false
  if (userStore.user?.role === 'ADMIN') {
    router.push('/admin/settings')
  } else {
    router.push('/settings')
  }
}

// 处理退出登录
const handleLogout = async () => {
  showUserMenu.value = false
  
  try {
    await ElMessageBox.confirm(
      '确定要退出系统吗？',
      '系统提示',
      {
        confirmButtonText: '确定退出',
        cancelButtonText: '取消',
        type: 'warning',
        customClass: 'sci-fi-message-box'
      }
    )
    
    await userStore.logout()
    ElMessage({
      message: '已安全退出系统',
      type: 'success',
      customClass: 'sci-fi-message'
    })
    router.push('/login')
  } catch (error) {
    // 用户取消退出
  }
}

// 更新时间
const updateTime = () => {
  const now = new Date()
  currentTime.value = now.toLocaleTimeString('zh-CN', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })
}

let timeInterval = null

onMounted(() => {
  updateTime()
  timeInterval = setInterval(updateTime, 1000)
  
  // 点击外部关闭用户菜单
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar-user')) {
      showUserMenu.value = false
    }
  })
})

onUnmounted(() => {
  if (timeInterval) {
    clearInterval(timeInterval)
  }
})
</script>

<style lang="scss" scoped>
.sci-fi-navbar {
  background: rgba(26, 26, 46, 0.95);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(0, 255, 255, 0.3);
  position: sticky;
  top: 0;
  z-index: 1000;
  
  .navbar-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
}

// 品牌标识
.navbar-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  
  .brand-icon {
    position: relative;
    width: 32px;
    height: 32px;
    
    .icon-core {
      position: absolute;
      top: 50%;
      left: 50%;
      width: 12px;
      height: 12px;
      background: var(--neon-blue);
      border-radius: 50%;
      transform: translate(-50%, -50%);
      box-shadow: 0 0 12px var(--neon-blue-glow);
      animation: coreGlow 2s ease-in-out infinite alternate;
    }
    
    .icon-ring {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      border: 2px solid rgba(0, 255, 255, 0.5);
      border-radius: 50%;
      animation: ringRotate 10s linear infinite;
      
      &::before {
        content: '';
        position: absolute;
        top: -2px;
        left: 50%;
        width: 4px;
        height: 4px;
        background: var(--neon-blue);
        border-radius: 50%;
        transform: translateX(-50%);
        box-shadow: 0 0 6px var(--neon-blue-glow);
      }
    }
  }
  
  .brand-text {
    font-family: 'Orbitron', monospace;
    font-size: 20px;
    font-weight: 700;
    color: var(--neon-blue);
    text-shadow: 0 0 10px var(--neon-blue-glow);
    animation: textGlow 3s ease-in-out infinite alternate;
  }
}

@keyframes coreGlow {
  0% { box-shadow: 0 0 12px var(--neon-blue-glow); }
  100% { box-shadow: 0 0 20px var(--neon-blue-glow), 0 0 30px var(--neon-blue-glow); }
}

@keyframes ringRotate {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

@keyframes textGlow {
  0% { text-shadow: 0 0 10px var(--neon-blue-glow); }
  100% { text-shadow: 0 0 15px var(--neon-blue-glow), 0 0 25px var(--neon-blue-glow); }
}

// 导航菜单
.navbar-nav {
  display: flex;
  gap: 8px;
  
  .nav-item {
    position: relative;
    cursor: pointer;
    
    .nav-link {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 16px;
      color: var(--text-secondary);
      font-family: 'Rajdhani', sans-serif;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      border-radius: 6px;
      transition: all var(--transition-normal) ease;
      position: relative;
      overflow: hidden;
      
      i {
        font-size: 16px;
      }
      
      .nav-glow {
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(0, 255, 255, 0.2), transparent);
        transition: left var(--transition-normal) ease;
      }
      
      &:hover {
        color: var(--neon-blue);
        background: rgba(0, 255, 255, 0.1);
        
        .nav-glow {
          left: 100%;
        }
      }
    }
    
    &.active .nav-link {
      color: var(--neon-blue);
      background: rgba(0, 255, 255, 0.15);
      box-shadow: 0 0 10px rgba(0, 255, 255, 0.3);
      
      &::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 50%;
        width: 80%;
        height: 2px;
        background: var(--neon-blue);
        transform: translateX(-50%);
        box-shadow: 0 0 6px var(--neon-blue-glow);
      }
    }
  }
}

// 用户信息
.navbar-user {
  position: relative;
  
  .user-info {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 8px 12px;
    border-radius: 8px;
    cursor: pointer;
    transition: all var(--transition-normal) ease;
    
    &:hover {
      background: rgba(0, 255, 255, 0.1);
    }
    
    .user-avatar {
      position: relative;
      width: 36px;
      height: 36px;
      background: linear-gradient(45deg, var(--neon-blue), var(--electric-blue));
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: 'Orbitron', monospace;
      font-weight: 700;
      color: var(--bg-primary);
      
      .avatar-ring {
        position: absolute;
        top: -2px;
        left: -2px;
        right: -2px;
        bottom: -2px;
        border: 1px solid rgba(0, 255, 255, 0.5);
        border-radius: 50%;
        animation: avatarRing 3s linear infinite;
      }
    }
    
    .user-details {
      .user-name {
        color: var(--text-primary);
        font-weight: 600;
        font-size: 14px;
      }
      
      .user-role {
        color: var(--text-muted);
        font-size: 12px;
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }
    }
    
    .dropdown-icon {
      color: var(--text-secondary);
      transition: transform var(--transition-normal) ease;
      
      &.rotated {
        transform: rotate(180deg);
      }
    }
  }
  
  .user-menu {
    position: absolute;
    top: 100%;
    right: 0;
    margin-top: 8px;
    background: var(--bg-card);
    border: 1px solid rgba(0, 255, 255, 0.3);
    border-radius: 12px;
    backdrop-filter: blur(20px);
    box-shadow: var(--shadow-neon);
    min-width: 200px;
    overflow: hidden;
    
    .menu-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 16px;
      color: var(--text-secondary);
      cursor: pointer;
      transition: all var(--transition-normal) ease;
      
      i {
        font-size: 16px;
        color: var(--neon-blue);
      }
      
      &:hover {
        background: rgba(0, 255, 255, 0.1);
        color: var(--text-primary);
      }
      
      &.logout {
        color: var(--neon-red);
        
        i {
          color: var(--neon-red);
        }
        
        &:hover {
          background: rgba(255, 0, 64, 0.1);
        }
      }
    }
    
    .menu-divider {
      height: 1px;
      background: linear-gradient(90deg, transparent, rgba(0, 255, 255, 0.3), transparent);
      margin: 8px 0;
    }
  }
}

@keyframes avatarRing {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

// 状态栏
.status-bar {
  background: rgba(0, 255, 255, 0.05);
  border-top: 1px solid rgba(0, 255, 255, 0.2);
  padding: 8px 24px;
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--text-muted);
  
  .status-item {
    display: flex;
    align-items: center;
    gap: 6px;
    
    .status-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--text-muted);
      
      &.online {
        background: var(--neon-green);
        box-shadow: 0 0 6px rgba(0, 255, 128, 0.5);
        animation: onlinePulse 2s ease-in-out infinite;
      }
    }
  }
}

@keyframes onlinePulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

// 菜单动画
.menu-fade-enter-active,
.menu-fade-leave-active {
  transition: all var(--transition-normal) ease;
}

.menu-fade-enter-from {
  opacity: 0;
  transform: translateY(-10px);
}

.menu-fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

// 响应式设计
@media (max-width: 768px) {
  .sci-fi-navbar {
    .navbar-container {
      padding: 0 16px;
      height: 56px;
    }
    
    .navbar-brand {
      .brand-text {
        font-size: 16px;
      }
    }
    
    .navbar-nav {
      display: none; // 移动端隐藏导航菜单，可以考虑添加汉堡菜单
    }
    
    .user-details {
      display: none; // 移动端隐藏用户详情
    }
  }
  
  .status-bar {
    padding: 6px 16px;
    font-size: 11px;
    
    .status-item:nth-child(2) {
      display: none; // 移动端隐藏时间显示
    }
  }
}
</style>