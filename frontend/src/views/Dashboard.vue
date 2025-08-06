<template>
  <div class="sci-fi-dashboard">
    <!-- 科幻导航栏 -->
    <SciFiNavbar />
    
    <!-- 主内容区域 -->
    <div class="dashboard-container">
      <!-- 欢迎横幅 -->
      <div class="welcome-banner">
        <div class="banner-content">
          <div class="welcome-text">
            <h1 class="welcome-title">
              欢迎回来，{{ userStore.user?.username }}
            </h1>
            <p class="welcome-subtitle">
              {{ getRoleWelcomeText() }}
            </p>
          </div>
          <div class="system-status">
            <div class="status-grid">
              <div class="status-item">
                <div class="status-icon online"></div>
                <span>系统运行正常</span>
              </div>
              <div class="status-item">
                <div class="status-icon"></div>
                <span>数据同步完成</span>
              </div>
              <div class="status-item">
                <div class="status-icon"></div>
                <span>安全连接已建立</span>
              </div>
            </div>
          </div>
        </div>
        <div class="banner-decoration">
          <div class="deco-circle"></div>
          <div class="deco-lines"></div>
        </div>
      </div>
      
      <!-- 统计卡片网格 -->
      <div class="stats-grid">
        <div 
          v-for="stat in statsData" 
          :key="stat.key"
          class="stat-card"
          @click="navigateToDetail(stat.route)"
        >
          <div class="stat-header">
            <div class="stat-icon" :class="stat.iconClass">
              <i :class="stat.icon"></i>
            </div>
            <div class="stat-trend" :class="stat.trendClass">
              <i :class="stat.trendIcon"></i>
              <span>{{ stat.trend }}</span>
            </div>
          </div>
          <div class="stat-content">
            <div class="stat-value">{{ stat.value }}</div>
            <div class="stat-label">{{ stat.label }}</div>
          </div>
          <div class="stat-footer">
            <div class="stat-description">{{ stat.description }}</div>
          </div>
          <div class="card-glow"></div>
        </div>
      </div>
      
      <!-- 功能模块网格 -->
      <div class="modules-grid">
        <div 
          v-for="module in moduleData" 
          :key="module.key"
          class="module-card"
          @click="navigateToModule(module.route)"
        >
          <div class="module-header">
            <div class="module-icon" :class="module.iconClass">
              <i :class="module.icon"></i>
            </div>
            <div class="module-status" :class="module.statusClass">
              {{ module.status }}
            </div>
          </div>
          <div class="module-content">
            <h3 class="module-title">{{ module.title }}</h3>
            <p class="module-description">{{ module.description }}</p>
          </div>
          <div class="module-footer">
            <div class="module-action">
              <span>{{ module.actionText }}</span>
              <i class="arrow-icon"></i>
            </div>
          </div>
          <div class="module-glow"></div>
        </div>
      </div>
      
      <!-- 最近活动 -->
      <div class="recent-activity">
        <div class="activity-header">
          <h2 class="section-title">
            <i class="title-icon"></i>
            最近活动
          </h2>
          <div class="activity-controls">
            <button class="control-btn" @click="refreshActivity">
              <i class="refresh-icon"></i>
              刷新
            </button>
          </div>
        </div>
        
        <div class="activity-timeline">
          <div 
            v-for="(activity, index) in recentActivities" 
            :key="index"
            class="timeline-item"
          >
            <div class="timeline-marker" :class="activity.type"></div>
            <div class="timeline-content">
              <div class="activity-time">{{ formatTime(activity.time) }}</div>
              <div class="activity-title">{{ activity.title }}</div>
              <div class="activity-description">{{ activity.description }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import SciFiNavbar from '@/components/SciFiNavbar.vue'
import { ElMessage } from 'element-plus'

const router = useRouter()
const userStore = useUserStore()

const statsData = ref([])
const moduleData = ref([])
const recentActivities = ref([])

// 获取角色欢迎文本
const getRoleWelcomeText = () => {
  const role = userStore.user?.role
  const roleTexts = {
    'ADMIN': '系统管理员控制台 - 全面监控系统运行状态',
    'TEACHER': '教师工作台 - 管理学生申请和竞赛评审',
    'STUDENT': '学生门户 - 查看申请状态和竞赛信息'
  }
  return roleTexts[role] || '欢迎使用学生综合评价系统'
}

// 根据角色初始化统计数据
const initStatsData = () => {
  const role = userStore.user?.role
  
  if (role === 'ADMIN') {
    statsData.value = [
      {
        key: 'users',
        label: '系统用户',
        value: '1,234',
        trend: '+12%',
        trendClass: 'positive',
        trendIcon: 'trend-up',
        icon: 'icon-users',
        iconClass: 'blue',
        description: '本月新增用户',
        route: '/admin/users'
      },
      {
        key: 'applications',
        label: '待审申请',
        value: '89',
        trend: '+5%',
        trendClass: 'positive',
        trendIcon: 'trend-up',
        icon: 'icon-applications',
        iconClass: 'orange',
        description: '需要处理的申请',
        route: '/admin/applications'
      },
      {
        key: 'competitions',
        label: '活跃竞赛',
        value: '15',
        trend: '0%',
        trendClass: 'neutral',
        trendIcon: 'trend-neutral',
        icon: 'icon-competitions',
        iconClass: 'green',
        description: '正在进行的竞赛',
        route: '/admin/competitions'
      },
      {
        key: 'system',
        label: '系统负载',
        value: '23%',
        trend: '-8%',
        trendClass: 'positive',
        trendIcon: 'trend-down',
        icon: 'icon-system',
        iconClass: 'purple',
        description: '服务器资源使用率',
        route: '/admin/settings'
      }
    ]
  } else if (role === 'TEACHER') {
    statsData.value = [
      {
        key: 'pending-reviews',
        label: '待审核',
        value: '12',
        trend: '+3',
        trendClass: 'neutral',
        trendIcon: 'trend-up',
        icon: 'icon-review',
        iconClass: 'orange',
        description: '需要您审核的申请',
        route: '/applications'
      },
      {
        key: 'completed-reviews',
        label: '已完成',
        value: '45',
        trend: '+8',
        trendClass: 'positive',
        trendIcon: 'trend-up',
        icon: 'icon-completed',
        iconClass: 'green',
        description: '本月完成的审核',
        route: '/applications'
      },
      {
        key: 'competitions',
        label: '管理竞赛',
        value: '6',
        trend: '+1',
        trendClass: 'positive',
        trendIcon: 'trend-up',
        icon: 'icon-competitions',
        iconClass: 'blue',
        description: '您负责的竞赛项目',
        route: '/competitions'
      },
      {
        key: 'students',
        label: '指导学生',
        value: '28',
        trend: '+2',
        trendClass: 'positive',
        trendIcon: 'trend-up',
        icon: 'icon-students',
        iconClass: 'purple',
        description: '您指导的学生数量',
        route: '/students'
      }
    ]
  } else {
    statsData.value = [
      {
        key: 'applications',
        label: '我的申请',
        value: '8',
        trend: '+2',
        trendClass: 'positive',
        trendIcon: 'trend-up',
        icon: 'icon-applications',
        iconClass: 'blue',
        description: '已提交的申请',
        route: '/applications'
      },
      {
        key: 'approved',
        label: '已通过',
        value: '5',
        trend: '+1',
        trendClass: 'positive',
        trendIcon: 'trend-up',
        icon: 'icon-approved',
        iconClass: 'green',
        description: '审核通过的申请',
        route: '/applications'
      },
      {
        key: 'competitions',
        label: '参与竞赛',
        value: '3',
        trend: '0',
        trendClass: 'neutral',
        trendIcon: 'trend-neutral',
        icon: 'icon-competitions',
        iconClass: 'orange',
        description: '正在参与的竞赛',
        route: '/competitions'
      },
      {
        key: 'ranking',
        label: '排名',
        value: '#15',
        trend: '+3',
        trendClass: 'positive',
        trendIcon: 'trend-up',
        icon: 'icon-ranking',
        iconClass: 'purple',
        description: '在排行榜中的位置',
        route: '/leaderboard'
      }
    ]
  }
}

// 根据角色初始化模块数据
const initModuleData = () => {
  const role = userStore.user?.role
  
  if (role === 'ADMIN') {
    moduleData.value = [
      {
        key: 'user-management',
        title: '用户管理',
        description: '管理系统用户账户、权限和角色分配',
        icon: 'icon-users',
        iconClass: 'blue',
        status: '在线',
        statusClass: 'online',
        actionText: '进入管理',
        route: '/admin/users'
      },
      {
        key: 'application-management',
        title: '申请管理',
        description: '监控和管理所有学生申请的审核流程',
        icon: 'icon-applications',
        iconClass: 'orange',
        status: '活跃',
        statusClass: 'active',
        actionText: '查看申请',
        route: '/admin/applications'
      },
      {
        key: 'competition-management',
        title: '竞赛管理',
        description: '创建、编辑和管理各类竞赛项目',
        icon: 'icon-competitions',
        iconClass: 'green',
        status: '正常',
        statusClass: 'normal',
        actionText: '管理竞赛',
        route: '/admin/competitions'
      },
      {
        key: 'system-settings',
        title: '系统设置',
        description: '配置系统参数、安全设置和维护工具',
        icon: 'icon-settings',
        iconClass: 'purple',
        status: '稳定',
        statusClass: 'stable',
        actionText: '系统配置',
        route: '/admin/settings'
      }
    ]
  } else if (role === 'TEACHER') {
    moduleData.value = [
      {
        key: 'review-applications',
        title: '申请审核',
        description: '审核学生提交的各类申请和材料',
        icon: 'icon-review',
        iconClass: 'orange',
        status: '待处理',
        statusClass: 'pending',
        actionText: '开始审核',
        route: '/applications'
      },
      {
        key: 'manage-competitions',
        title: '竞赛管理',
        description: '管理您负责的竞赛项目和参赛学生',
        icon: 'icon-competitions',
        iconClass: 'blue',
        status: '进行中',
        statusClass: 'active',
        actionText: '管理竞赛',
        route: '/competitions'
      },
      {
        key: 'statistics',
        title: '统计报告',
        description: '查看学生表现和竞赛数据统计分析',
        icon: 'icon-statistics',
        iconClass: 'green',
        status: '已更新',
        statusClass: 'updated',
        actionText: '查看报告',
        route: '/statistics'
      }
    ]
  } else {
    moduleData.value = [
      {
        key: 'my-applications',
        title: '我的申请',
        description: '查看和管理您提交的所有申请',
        icon: 'icon-applications',
        iconClass: 'blue',
        status: '活跃',
        statusClass: 'active',
        actionText: '查看申请',
        route: '/applications'
      },
      {
        key: 'competitions',
        title: '竞赛信息',
        description: '浏览可参与的竞赛项目和报名',
        icon: 'icon-competitions',
        iconClass: 'green',
        status: '开放',
        statusClass: 'open',
        actionText: '查看竞赛',
        route: '/competitions'
      },
      {
        key: 'leaderboard',
        title: '排行榜',
        description: '查看您在各项竞赛中的排名情况',
        icon: 'icon-ranking',
        iconClass: 'purple',
        status: '实时',
        statusClass: 'realtime',
        actionText: '查看排名',
        route: '/leaderboard'
      }
    ]
  }
}

// 初始化最近活动
const initRecentActivities = () => {
  const role = userStore.user?.role
  const now = new Date()
  
  if (role === 'ADMIN') {
    recentActivities.value = [
      {
        type: 'success',
        time: new Date(now - 5 * 60 * 1000),
        title: '系统备份完成',
        description: '数据库自动备份已成功完成'
      },
      {
        type: 'info',
        time: new Date(now - 15 * 60 * 1000),
        title: '新用户注册',
        description: '用户 "张三" 已成功注册学生账户'
      },
      {
        type: 'warning',
        time: new Date(now - 30 * 60 * 1000),
        title: '系统负载警告',
        description: 'CPU使用率达到85%，建议检查系统性能'
      },
      {
        type: 'success',
        time: new Date(now - 60 * 60 * 1000),
        title: '竞赛创建成功',
        description: '新竞赛 "编程大赛2024" 已创建并发布'
      }
    ]
  } else if (role === 'TEACHER') {
    recentActivities.value = [
      {
        type: 'info',
        time: new Date(now - 10 * 60 * 1000),
        title: '新申请待审核',
        description: '学生李四提交了奖学金申请，等待您的审核'
      },
      {
        type: 'success',
        time: new Date(now - 25 * 60 * 1000),
        title: '审核已完成',
        description: '您已完成对王五申请的审核，结果：通过'
      },
      {
        type: 'info',
        time: new Date(now - 45 * 60 * 1000),
        title: '竞赛报名开始',
        description: '您负责的 "数学建模竞赛" 开始接受报名'
      }
    ]
  } else {
    recentActivities.value = [
      {
        type: 'success',
        time: new Date(now - 8 * 60 * 1000),
        title: '申请审核通过',
        description: '您的奖学金申请已通过审核'
      },
      {
        type: 'info',
        time: new Date(now - 20 * 60 * 1000),
        title: '竞赛报名成功',
        description: '您已成功报名参加 "编程大赛2024"'
      },
      {
        type: 'warning',
        time: new Date(now - 40 * 60 * 1000),
        title: '申请材料不完整',
        description: '您的创新项目申请缺少部分材料，请及时补充'
      }
    ]
  }
}

// 导航到详情页面
const navigateToDetail = (route) => {
  if (route) {
    router.push(route)
  }
}

// 导航到模块页面
const navigateToModule = (route) => {
  if (route) {
    router.push(route)
  }
}

// 刷新活动
const refreshActivity = () => {
  ElMessage({
    message: '活动数据已刷新',
    type: 'success',
    customClass: 'sci-fi-message'
  })
  initRecentActivities()
}

// 格式化时间
const formatTime = (time) => {
  const now = new Date()
  const diff = now - time
  const minutes = Math.floor(diff / (1000 * 60))
  const hours = Math.floor(diff / (1000 * 60 * 60))
  
  if (minutes < 1) return '刚刚'
  if (minutes < 60) return `${minutes}分钟前`
  if (hours < 24) return `${hours}小时前`
  return time.toLocaleDateString('zh-CN')
}

onMounted(() => {
  initStatsData()
  initModuleData()
  initRecentActivities()
})
</script>

<style lang="scss" scoped>
.sci-fi-dashboard {
  min-height: 100vh;
  background: var(--bg-primary);
}

.dashboard-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px;
}

// 欢迎横幅
.welcome-banner {
  background: var(--bg-card);
  border: 1px solid rgba(0, 255, 255, 0.3);
  border-radius: 16px;
  padding: 32px;
  margin-bottom: 32px;
  position: relative;
  backdrop-filter: blur(20px);
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, var(--neon-blue), transparent);
    animation: scanLine 4s ease-in-out infinite;
  }
  
  .banner-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: relative;
    z-index: 1;
    
    .welcome-text {
      .welcome-title {
        font-family: 'Orbitron', monospace;
        font-size: 28px;
        font-weight: 700;
        color: var(--neon-blue);
        margin-bottom: 8px;
        text-shadow: 0 0 15px var(--neon-blue-glow);
      }
      
      .welcome-subtitle {
        color: var(--text-secondary);
        font-size: 16px;
        font-weight: 400;
      }
    }
    
    .system-status {
      .status-grid {
        display: flex;
        flex-direction: column;
        gap: 8px;
        
        .status-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          color: var(--text-secondary);
          
          .status-icon {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: var(--text-muted);
            
            &.online {
              background: var(--neon-green);
              box-shadow: 0 0 8px rgba(0, 255, 128, 0.5);
              animation: statusPulse 2s ease-in-out infinite;
            }
          }
        }
      }
    }
  }
  
  .banner-decoration {
    position: absolute;
    top: 0;
    right: 0;
    width: 200px;
    height: 100%;
    opacity: 0.1;
    pointer-events: none;
    
    .deco-circle {
      position: absolute;
      top: 50%;
      right: 20px;
      width: 120px;
      height: 120px;
      border: 2px solid var(--neon-blue);
      border-radius: 50%;
      transform: translateY(-50%);
      animation: decorationRotate 20s linear infinite;
    }
    
    .deco-lines {
      position: absolute;
      top: 0;
      right: 0;
      width: 100%;
      height: 100%;
      background-image: 
        linear-gradient(45deg, transparent 40%, rgba(0, 255, 255, 0.1) 50%, transparent 60%),
        linear-gradient(-45deg, transparent 40%, rgba(0, 255, 255, 0.1) 50%, transparent 60%);
    }
  }
}

@keyframes statusPulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

@keyframes decorationRotate {
  0% { transform: translateY(-50%) rotate(0deg); }
  100% { transform: translateY(-50%) rotate(360deg); }
}

// 统计卡片网格
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
  margin-bottom: 32px;
  
  .stat-card {
    background: var(--bg-card);
    border: 1px solid rgba(0, 255, 255, 0.2);
    border-radius: 12px;
    padding: 24px;
    cursor: pointer;
    transition: all var(--transition-normal) ease;
    position: relative;
    backdrop-filter: blur(10px);
    overflow: hidden;
    
    &:hover {
      border-color: var(--neon-blue);
      box-shadow: var(--shadow-neon);
      transform: translateY(-4px);
      
      .card-glow {
        opacity: 1;
      }
    }
    
    .stat-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
      
      .stat-icon {
        width: 48px;
        height: 48px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 24px;
        
        &.blue {
          background: linear-gradient(45deg, var(--neon-blue), var(--electric-blue));
          color: var(--bg-primary);
        }
        
        &.green {
          background: linear-gradient(45deg, var(--neon-green), #00cc66);
          color: var(--bg-primary);
        }
        
        &.orange {
          background: linear-gradient(45deg, var(--neon-orange), #ff9933);
          color: var(--bg-primary);
        }
        
        &.purple {
          background: linear-gradient(45deg, var(--neon-purple), var(--electric-purple));
          color: var(--bg-primary);
        }
      }
      
      .stat-trend {
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: 14px;
        font-weight: 600;
        
        &.positive {
          color: var(--neon-green);
        }
        
        &.negative {
          color: var(--neon-red);
        }
        
        &.neutral {
          color: var(--text-muted);
        }
      }
    }
    
    .stat-content {
      margin-bottom: 12px;
      
      .stat-value {
        font-family: 'Orbitron', monospace;
        font-size: 32px;
        font-weight: 700;
        color: var(--text-primary);
        margin-bottom: 4px;
      }
      
      .stat-label {
        color: var(--text-secondary);
        font-size: 16px;
        font-weight: 500;
      }
    }
    
    .stat-footer {
      .stat-description {
        color: var(--text-muted);
        font-size: 14px;
      }
    }
    
    .card-glow {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(45deg, transparent, rgba(0, 255, 255, 0.05), transparent);
      opacity: 0;
      transition: opacity var(--transition-normal) ease;
      pointer-events: none;
    }
  }
}

// 模块网格
.modules-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 24px;
  margin-bottom: 32px;
  
  .module-card {
    background: var(--bg-card);
    border: 1px solid rgba(0, 255, 255, 0.2);
    border-radius: 12px;
    padding: 24px;
    cursor: pointer;
    transition: all var(--transition-normal) ease;
    position: relative;
    backdrop-filter: blur(10px);
    overflow: hidden;
    
    &:hover {
      border-color: var(--neon-blue);
      box-shadow: var(--shadow-neon);
      transform: translateY(-4px);
      
      .module-glow {
        opacity: 1;
      }
      
      .arrow-icon {
        transform: translateX(4px);
      }
    }
    
    .module-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
      
      .module-icon {
        width: 56px;
        height: 56px;
        border-radius: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 28px;
        
        &.blue {
          background: linear-gradient(45deg, var(--neon-blue), var(--electric-blue));
          color: var(--bg-primary);
        }
        
        &.green {
          background: linear-gradient(45deg, var(--neon-green), #00cc66);
          color: var(--bg-primary);
        }
        
        &.orange {
          background: linear-gradient(45deg, var(--neon-orange), #ff9933);
          color: var(--bg-primary);
        }
        
        &.purple {
          background: linear-gradient(45deg, var(--neon-purple), var(--electric-purple));
          color: var(--bg-primary);
        }
      }
      
      .module-status {
        padding: 4px 12px;
        border-radius: 20px;
        font-size: 12px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        
        &.online, &.active, &.open {
          background: rgba(0, 255, 128, 0.2);
          color: var(--neon-green);
          border: 1px solid var(--neon-green);
        }
        
        &.pending {
          background: rgba(255, 128, 0, 0.2);
          color: var(--neon-orange);
          border: 1px solid var(--neon-orange);
        }
        
        &.normal, &.stable, &.updated, &.realtime {
          background: rgba(0, 255, 255, 0.2);
          color: var(--neon-blue);
          border: 1px solid var(--neon-blue);
        }
      }
    }
    
    .module-content {
      margin-bottom: 20px;
      
      .module-title {
        font-family: 'Orbitron', monospace;
        font-size: 20px;
        font-weight: 600;
        color: var(--text-primary);
        margin-bottom: 8px;
      }
      
      .module-description {
        color: var(--text-secondary);
        font-size: 14px;
        line-height: 1.5;
      }
    }
    
    .module-footer {
      .module-action {
        display: flex;
        align-items: center;
        justify-content: space-between;
        color: var(--neon-blue);
        font-size: 14px;
        font-weight: 500;
        
        .arrow-icon {
          transition: transform var(--transition-normal) ease;
          
          &::before {
            content: '→';
            font-size: 16px;
          }
        }
      }
    }
    
    .module-glow {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(45deg, transparent, rgba(0, 255, 255, 0.05), transparent);
      opacity: 0;
      transition: opacity var(--transition-normal) ease;
      pointer-events: none;
    }
  }
}

// 最近活动样式
.recent-activity {
  background: var(--bg-card);
  border: 1px solid rgba(0, 255, 255, 0.3);
  border-radius: 16px;
  padding: 24px;
  backdrop-filter: blur(20px);
  
  .activity-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;
    padding-bottom: 16px;
    border-bottom: 1px solid rgba(0, 255, 255, 0.2);
    
    .section-title {
      display: flex;
      align-items: center;
      gap: 12px;
      font-family: 'Orbitron', monospace;
      font-size: 20px;
      font-weight: 600;
      color: var(--text-primary);
      
      .title-icon {
        width: 24px;
        height: 24px;
        background: linear-gradient(45deg, var(--neon-blue), var(--electric-blue));
        border-radius: 6px;
        display: flex;
        align-items: center;
        justify-content: center;
        
        &::before {
          content: '⚡';
          color: var(--bg-primary);
          font-size: 14px;
        }
      }
    }
    
    .activity-controls {
      .control-btn {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 16px;
        background: transparent;
        border: 1px solid rgba(0, 255, 255, 0.3);
        color: var(--text-secondary);
        border-radius: 6px;
        cursor: pointer;
        transition: all var(--transition-normal) ease;
        font-size: 14px;
        
        .refresh-icon {
          &::before {
            content: '↻';
            font-size: 16px;
          }
        }
        
        &:hover {
          border-color: var(--neon-blue);
          color: var(--neon-blue);
          background: rgba(0, 255, 255, 0.1);
        }
      }
    }
  }
  
  .activity-timeline {
    position: relative;
    
    &::before {
      content: '';
      position: absolute;
      left: 12px;
      top: 0;
      bottom: 0;
      width: 2px;
      background: linear-gradient(180deg, var(--neon-blue), transparent);
    }
    
    .timeline-item {
      display: flex;
      gap: 16px;
      margin-bottom: 24px;
      position: relative;
      
      &:last-child {
        margin-bottom: 0;
      }
      
      .timeline-marker {
        width: 24px;
        height: 24px;
        border-radius: 50%;
        border: 2px solid var(--bg-card);
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
        z-index: 1;
        flex-shrink: 0;
        
        &::before {
          content: '';
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--text-muted);
        }
        
        &.success {
          background: rgba(0, 255, 128, 0.2);
          border-color: var(--neon-green);
          
          &::before {
            background: var(--neon-green);
            box-shadow: 0 0 8px rgba(0, 255, 128, 0.5);
          }
        }
        
        &.info {
          background: rgba(0, 255, 255, 0.2);
          border-color: var(--neon-blue);
          
          &::before {
            background: var(--neon-blue);
            box-shadow: 0 0 8px var(--neon-blue-glow);
          }
        }
        
        &.warning {
          background: rgba(255, 128, 0, 0.2);
          border-color: var(--neon-orange);
          
          &::before {
            background: var(--neon-orange);
            box-shadow: 0 0 8px rgba(255, 128, 0, 0.5);
          }
        }
        
        &.error {
          background: rgba(255, 0, 64, 0.2);
          border-color: var(--neon-red);
          
          &::before {
            background: var(--neon-red);
            box-shadow: 0 0 8px rgba(255, 0, 64, 0.5);
          }
        }
      }
      
      .timeline-content {
        flex: 1;
        padding-top: 2px;
        
        .activity-time {
          color: var(--text-muted);
          font-size: 12px;
          margin-bottom: 4px;
          font-family: 'Rajdhani', monospace;
        }
        
        .activity-title {
          color: var(--text-primary);
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 4px;
        }
        
        .activity-description {
          color: var(--text-secondary);
          font-size: 14px;
          line-height: 1.4;
        }
      }
    }
  }
}

// 响应式设计
@media (max-width: 768px) {
  .dashboard-container {
    padding: 16px;
  }
  
  .welcome-banner {
    padding: 20px;
    
    .banner-content {
      flex-direction: column;
      align-items: flex-start;
      gap: 16px;
      
      .welcome-text {
        .welcome-title {
          font-size: 24px;
        }
        
        .welcome-subtitle {
          font-size: 14px;
        }
      }
      
      .system-status {
        .status-grid {
          flex-direction: row;
          gap: 16px;
        }
      }
    }
    
    .banner-decoration {
      display: none;
    }
  }
  
  .stats-grid {
    grid-template-columns: 1fr;
    gap: 16px;
    margin-bottom: 24px;
    
    .stat-card {
      padding: 20px;
      
      .stat-content {
        .stat-value {
          font-size: 28px;
        }
      }
    }
  }
  
  .modules-grid {
    grid-template-columns: 1fr;
    gap: 16px;
    margin-bottom: 24px;
    
    .module-card {
      padding: 20px;
      
      .module-header {
        .module-icon {
          width: 48px;
          height: 48px;
          font-size: 24px;
        }
      }
      
      .module-content {
        .module-title {
          font-size: 18px;
        }
      }
    }
  }
  
  .recent-activity {
    padding: 20px;
    
    .activity-header {
      flex-direction: column;
      align-items: flex-start;
      gap: 12px;
      
      .section-title {
        font-size: 18px;
      }
    }
    
    .activity-timeline {
      &::before {
        left: 8px;
      }
      
      .timeline-item {
        gap: 12px;
        
        .timeline-marker {
          width: 16px;
          height: 16px;
          
          &::before {
            width: 6px;
            height: 6px;
          }
        }
        
        .timeline-content {
          .activity-title {
            font-size: 15px;
          }
          
          .activity-description {
            font-size: 13px;
          }
        }
      }
    }
  }
}

@media (max-width: 480px) {
  .dashboard-container {
    padding: 12px;
  }
  
  .welcome-banner {
    padding: 16px;
    margin-bottom: 20px;
  }
  
  .stats-grid,
  .modules-grid {
    gap: 12px;
    margin-bottom: 20px;
  }
  
  .stat-card,
  .module-card {
    padding: 16px;
  }
  
  .recent-activity {
    padding: 16px;
  }
}
