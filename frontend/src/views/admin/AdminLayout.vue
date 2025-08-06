<template>
  <div class="admin-layout">
    <el-container>
      <!-- 侧边栏 -->
      <el-aside :width="sidebarCollapsed ? '64px' : '240px'" class="admin-sidebar">
        <div class="sidebar-header">
          <div class="logo" v-if="!sidebarCollapsed">
            <h3>管理后台</h3>
          </div>
          <el-button
            type="text"
            @click="toggleSidebar"
            class="collapse-btn"
          >
            <el-icon>
              <Expand v-if="sidebarCollapsed" />
              <Fold v-else />
            </el-icon>
          </el-button>
        </div>
        
        <el-menu
          :default-active="activeMenu"
          :collapse="sidebarCollapsed"
          :unique-opened="true"
          router
          class="admin-menu"
        >
          <el-menu-item index="/admin/dashboard">
            <el-icon><Odometer /></el-icon>
            <span>仪表板</span>
          </el-menu-item>
          
          <el-menu-item index="/admin/applications">
            <el-icon><Document /></el-icon>
            <span>申请审核</span>
          </el-menu-item>
          
          <el-menu-item index="/admin/competitions">
            <el-icon><Trophy /></el-icon>
            <span>竞赛管理</span>
          </el-menu-item>
          
          <el-menu-item index="/admin/users" v-if="userStore.isAdmin">
            <el-icon><User /></el-icon>
            <span>用户管理</span>
          </el-menu-item>
          
          <el-menu-item index="/admin/settings" v-if="userStore.isAdmin">
            <el-icon><Setting /></el-icon>
            <span>系统设置</span>
          </el-menu-item>
        </el-menu>
      </el-aside>

      <!-- 主内容区 -->
      <el-container>
        <!-- 顶部导航 -->
        <el-header class="admin-header">
          <div class="header-left">
            <el-breadcrumb separator="/">
              <el-breadcrumb-item :to="{ path: '/admin' }">管理后台</el-breadcrumb-item>
              <el-breadcrumb-item>{{ currentPageTitle }}</el-breadcrumb-item>
            </el-breadcrumb>
          </div>
          
          <div class="header-right">
            <el-dropdown @command="handleCommand">
              <div class="user-info">
                <el-avatar :size="32">
                  {{ userStore.user?.realName?.charAt(0) }}
                </el-avatar>
                <span class="username">{{ userStore.user?.realName }}</span>
                <el-icon><ArrowDown /></el-icon>
              </div>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item command="profile">
                    <el-icon><User /></el-icon>
                    个人资料
                  </el-dropdown-item>
                  <el-dropdown-item command="dashboard">
                    <el-icon><House /></el-icon>
                    返回前台
                  </el-dropdown-item>
                  <el-dropdown-item divided command="logout">
                    <el-icon><SwitchButton /></el-icon>
                    退出登录
                  </el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>
        </el-header>

        <!-- 主要内容 -->
        <el-main class="admin-main">
          <router-view />
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { ElMessage } from 'element-plus'
import {
  Expand,
  Fold,
  Odometer,
  Document,
  Trophy,
  User,
  Setting,
  ArrowDown,
  House,
  SwitchButton
} from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const sidebarCollapsed = ref(false)

const activeMenu = computed(() => route.path)

const currentPageTitle = computed(() => {
  const titles = {
    '/admin/dashboard': '仪表板',
    '/admin/applications': '申请审核',
    '/admin/competitions': '竞赛管理',
    '/admin/users': '用户管理',
    '/admin/settings': '系统设置'
  }
  return titles[route.path] || '管理后台'
})

const toggleSidebar = () => {
  sidebarCollapsed.value = !sidebarCollapsed.value
}

const handleCommand = async (command) => {
  switch (command) {
    case 'profile':
      router.push('/profile')
      break
    case 'dashboard':
      router.push('/dashboard')
      break
    case 'logout':
      try {
        await userStore.logout()
        // 使用replace而不是push，避免用户通过后退按钮回到管理页面
        await router.replace('/login')
      } catch (error) {
        console.error('退出登录失败:', error)
        // 即使API调用失败，也要清除本地状态并跳转
        userStore.clearAuth()
        await router.replace('/login')
      }
      break
  }
}
</script>

<style lang="scss" scoped>
.admin-layout {
  height: 100vh;
}

.admin-sidebar {
  background: #304156;
  transition: width 0.3s;
  
  .sidebar-header {
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 20px;
    border-bottom: 1px solid #434a50;
    
    .logo {
      h3 {
        margin: 0;
        color: white;
        font-size: 18px;
        font-weight: 600;
      }
    }
    
    .collapse-btn {
      color: white;
      
      &:hover {
        background: rgba(255, 255, 255, 0.1);
      }
    }
  }
  
  .admin-menu {
    border: none;
    background: transparent;
    
    :deep(.el-menu-item) {
      color: #bfcbd9;
      
      &:hover {
        background: rgba(255, 255, 255, 0.1);
        color: white;
      }
      
      &.is-active {
        background: var(--el-color-primary);
        color: white;
      }
    }
  }
}

.admin-header {
  background: white;
  border-bottom: 1px solid var(--el-border-color-light);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  
  .header-left {
    .el-breadcrumb {
      font-size: 14px;
    }
  }
  
  .header-right {
    .user-info {
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      padding: 8px 12px;
      border-radius: 6px;
      transition: background 0.3s;
      
      &:hover {
        background: var(--el-color-primary-light-9);
      }
      
      .username {
        font-size: 14px;
        color: var(--el-text-color-primary);
      }
    }
  }
}

.admin-main {
  background: #f0f2f5;
  padding: 20px;
}

@media (max-width: 768px) {
  .admin-layout {
    .admin-sidebar {
      position: fixed;
      z-index: 1000;
      height: 100vh;
    }
    
    .admin-header {
      padding: 0 15px;
      
      .header-right {
        .user-info {
          .username {
            display: none;
          }
        }
      }
    }
    
    .admin-main {
      padding: 15px;
    }
  }
}
</style>
