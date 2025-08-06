<template>
  <div class="admin-dashboard">
    <!-- 统计卡片 -->
    <div class="stats-section">
      <el-row :gutter="20">
        <el-col :xs="24" :sm="12" :md="6" v-for="stat in stats" :key="stat.key">
          <el-card class="stat-card" :class="stat.type">
            <div class="stat-content">
              <div class="stat-icon">
                <el-icon :size="30">
                  <component :is="stat.icon" />
                </el-icon>
              </div>
              <div class="stat-info">
                <div class="stat-value">{{ stat.value }}</div>
                <div class="stat-label">{{ stat.label }}</div>
                <div class="stat-change" :class="stat.changeType">
                  <el-icon><ArrowUp v-if="stat.changeType === 'increase'" /><ArrowDown v-else /></el-icon>
                  {{ stat.change }}%
                </div>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>

    <el-row :gutter="20">
      <!-- 左侧图表区域 -->
      <el-col :xs="24" :lg="16">
        <!-- 申请趋势图 -->
        <el-card class="chart-card">
          <template #header>
            <div class="card-header">
              <h3>申请趋势</h3>
              <el-radio-group v-model="trendPeriod" size="small">
                <el-radio-button label="week">最近7天</el-radio-button>
                <el-radio-button label="month">最近30天</el-radio-button>
                <el-radio-button label="year">最近一年</el-radio-button>
              </el-radio-group>
            </div>
          </template>
          <div class="chart-container">
            <div class="mock-chart">
              <div class="chart-title">申请数量趋势图</div>
              <div class="chart-placeholder">
                <el-icon size="60" color="#ddd"><TrendCharts /></el-icon>
                <p>图表数据加载中...</p>
              </div>
            </div>
          </div>
        </el-card>

        <!-- 竞赛分布 -->
        <el-card class="chart-card">
          <template #header>
            <div class="card-header">
              <h3>竞赛类型分布</h3>
            </div>
          </template>
          <div class="chart-container">
            <div class="distribution-chart">
              <div class="chart-item" v-for="item in competitionDistribution" :key="item.type">
                <div class="chart-bar">
                  <div class="bar-fill" :style="{ width: item.percentage + '%', background: item.color }"></div>
                </div>
                <div class="chart-info">
                  <span class="type-name">{{ item.name }}</span>
                  <span class="type-count">{{ item.count }}</span>
                </div>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>

      <!-- 右侧信息区域 -->
      <el-col :xs="24" :lg="8">
        <!-- 待处理事项 -->
        <el-card class="pending-card">
          <template #header>
            <div class="card-header">
              <h3>待处理事项</h3>
              <el-link type="primary" @click="$router.push('/admin/applications')">
                查看全部
              </el-link>
            </div>
          </template>
          <div class="pending-list">
            <div
              v-for="item in pendingItems"
              :key="item.id"
              class="pending-item"
              @click="handlePendingItem(item)"
            >
              <div class="item-icon">
                <el-icon :color="item.color">
                  <component :is="item.icon" />
                </el-icon>
              </div>
              <div class="item-content">
                <div class="item-title">{{ item.title }}</div>
                <div class="item-time">{{ item.time }}</div>
              </div>
              <div class="item-badge">
                <el-badge :value="item.count" :type="item.badgeType" />
              </div>
            </div>
          </div>
        </el-card>

        <!-- 最新动态 -->
        <el-card class="activity-card">
          <template #header>
            <div class="card-header">
              <h3>最新动态</h3>
            </div>
          </template>
          <el-timeline class="activity-timeline">
            <el-timeline-item
              v-for="activity in recentActivities"
              :key="activity.id"
              :timestamp="activity.time"
              :type="activity.type"
              size="small"
            >
              {{ activity.content }}
            </el-timeline-item>
          </el-timeline>
        </el-card>

        <!-- 系统状态 -->
        <el-card class="system-card">
          <template #header>
            <div class="card-header">
              <h3>系统状态</h3>
            </div>
          </template>
          <div class="system-status">
            <div class="status-item">
              <div class="status-label">系统运行时间</div>
              <div class="status-value">{{ systemStatus.uptime }}</div>
            </div>
            <div class="status-item">
              <div class="status-label">在线用户</div>
              <div class="status-value">{{ systemStatus.onlineUsers }}</div>
            </div>
            <div class="status-item">
              <div class="status-label">数据库状态</div>
              <div class="status-value">
                <el-tag :type="systemStatus.dbStatus === 'normal' ? 'success' : 'danger'" size="small">
                  {{ systemStatus.dbStatus === 'normal' ? '正常' : '异常' }}
                </el-tag>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import {
  User,
  Document,
  Trophy,
  Check,
  ArrowUp,
  ArrowDown,
  TrendCharts,
  Clock,
  Warning
} from '@element-plus/icons-vue'

const router = useRouter()
const trendPeriod = ref('month')

const stats = reactive([
  {
    key: 'totalUsers',
    label: '总用户数',
    value: 1248,
    change: 12.5,
    changeType: 'increase',
    icon: User,
    type: 'primary'
  },
  {
    key: 'totalApplications',
    label: '总申请数',
    value: 892,
    change: 8.3,
    changeType: 'increase',
    icon: Document,
    type: 'success'
  },
  {
    key: 'pendingReviews',
    label: '待审核',
    value: 45,
    change: -5.2,
    changeType: 'decrease',
    icon: Clock,
    type: 'warning'
  },
  {
    key: 'approvedApplications',
    label: '已通过',
    value: 756,
    change: 15.7,
    changeType: 'increase',
    icon: Check,
    type: 'info'
  }
])

const competitionDistribution = reactive([
  { type: 'ACADEMIC', name: '学科竞赛', count: 456, percentage: 60, color: '#409EFF' },
  { type: 'INNOVATION', name: '科技创新', count: 234, percentage: 31, color: '#67C23A' },
  { type: 'CULTURAL', name: '文体活动', count: 68, percentage: 9, color: '#E6A23C' }
])

const pendingItems = reactive([
  {
    id: 1,
    title: '待审核申请',
    count: 23,
    time: '2小时前更新',
    icon: Document,
    color: '#409EFF',
    badgeType: 'primary',
    type: 'applications'
  },
  {
    id: 2,
    title: '系统异常',
    count: 2,
    time: '30分钟前',
    icon: Warning,
    color: '#F56C6C',
    badgeType: 'danger',
    type: 'system'
  },
  {
    id: 3,
    title: '新用户注册',
    count: 8,
    time: '1小时前',
    icon: User,
    color: '#67C23A',
    badgeType: 'success',
    type: 'users'
  }
])

const recentActivities = reactive([
  {
    id: 1,
    content: '张教授审核通过了"数学建模竞赛"申请',
    time: '10分钟前',
    type: 'success'
  },
  {
    id: 2,
    content: '新增竞赛"创新创业大赛"',
    time: '1小时前',
    type: 'primary'
  },
  {
    id: 3,
    content: '用户"李四"提交了新申请',
    time: '2小时前',
    type: 'info'
  },
  {
    id: 4,
    content: '系统完成了数据备份',
    time: '3小时前',
    type: 'success'
  }
])

const systemStatus = reactive({
  uptime: '15天 8小时',
  onlineUsers: 156,
  dbStatus: 'normal'
})

const handlePendingItem = (item) => {
  switch (item.type) {
    case 'applications':
      router.push('/admin/applications')
      break
    case 'users':
      router.push('/admin/users')
      break
    case 'system':
      router.push('/admin/settings')
      break
  }
}

onMounted(() => {
  // 加载仪表板数据
  console.log('管理员仪表板已加载')
})
</script>

<style lang="scss" scoped>
.admin-dashboard {
  .stats-section {
    margin-bottom: 20px;
    
    .stat-card {
      height: 120px;
      cursor: pointer;
      transition: all 0.3s ease;
      
      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
      }
      
      &.primary { border-left: 4px solid var(--el-color-primary); }
      &.success { border-left: 4px solid var(--el-color-success); }
      &.warning { border-left: 4px solid var(--el-color-warning); }
      &.info { border-left: 4px solid var(--el-color-info); }
      
      :deep(.el-card__body) {
        padding: 20px;
        height: 100%;
        display: flex;
        align-items: center;
      }
      
      .stat-content {
        display: flex;
        align-items: center;
        width: 100%;
        
        .stat-icon {
          margin-right: 15px;
          opacity: 0.8;
        }
        
        .stat-info {
          flex: 1;
          
          .stat-value {
            font-size: 28px;
            font-weight: 600;
            color: var(--el-text-color-primary);
            line-height: 1;
            margin-bottom: 5px;
          }
          
          .stat-label {
            font-size: 14px;
            color: var(--el-text-color-regular);
            margin-bottom: 5px;
          }
          
          .stat-change {
            font-size: 12px;
            display: flex;
            align-items: center;
            gap: 2px;
            
            &.increase {
              color: var(--el-color-success);
            }
            
            &.decrease {
              color: var(--el-color-danger);
            }
          }
        }
      }
    }
  }
  
  .chart-card {
    margin-bottom: 20px;
    
    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      
      h3 {
        margin: 0;
        color: var(--el-text-color-primary);
        font-size: 16px;
        font-weight: 600;
      }
    }
    
    .chart-container {
      height: 300px;
      
      .mock-chart {
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        
        .chart-title {
          font-size: 16px;
          color: var(--el-text-color-primary);
          margin-bottom: 20px;
        }
        
        .chart-placeholder {
          text-align: center;
          color: var(--el-text-color-secondary);
        }
      }
      
      .distribution-chart {
        padding: 20px 0;
        
        .chart-item {
          display: flex;
          align-items: center;
          margin-bottom: 20px;
          
          &:last-child {
            margin-bottom: 0;
          }
          
          .chart-bar {
            width: 200px;
            height: 20px;
            background: #f0f0f0;
            border-radius: 10px;
            margin-right: 15px;
            overflow: hidden;
            
            .bar-fill {
              height: 100%;
              border-radius: 10px;
              transition: width 0.3s ease;
            }
          }
          
          .chart-info {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex: 1;
            
            .type-name {
              color: var(--el-text-color-primary);
              font-weight: 500;
            }
            
            .type-count {
              color: var(--el-text-color-regular);
              font-weight: 600;
            }
          }
        }
      }
    }
  }
  
  .pending-card {
    margin-bottom: 20px;
    
    .pending-list {
      .pending-item {
        display: flex;
        align-items: center;
        padding: 12px 0;
        border-bottom: 1px solid var(--el-border-color-lighter);
        cursor: pointer;
        transition: background 0.3s;
        
        &:hover {
          background: var(--el-color-primary-light-9);
        }
        
        &:last-child {
          border-bottom: none;
        }
        
        .item-icon {
          margin-right: 12px;
        }
        
        .item-content {
          flex: 1;
          
          .item-title {
            font-size: 14px;
            color: var(--el-text-color-primary);
            margin-bottom: 4px;
          }
          
          .item-time {
            font-size: 12px;
            color: var(--el-text-color-secondary);
          }
        }
      }
    }
  }
  
  .activity-card {
    margin-bottom: 20px;
    
    .activity-timeline {
      padding-left: 10px;
    }
  }
  
  .system-card {
    .system-status {
      .status-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12px 0;
        border-bottom: 1px solid var(--el-border-color-lighter);
        
        &:last-child {
          border-bottom: none;
        }
        
        .status-label {
          color: var(--el-text-color-regular);
          font-size: 14px;
        }
        
        .status-value {
          color: var(--el-text-color-primary);
          font-weight: 600;
        }
      }
    }
  }
}

@media (max-width: 768px) {
  .admin-dashboard {
    .stats-section {
      .stat-card {
        margin-bottom: 15px;
      }
    }
    
    .chart-card {
      .chart-container {
        .distribution-chart {
          .chart-item {
            .chart-bar {
              width: 120px;
            }
          }
        }
      }
    }
  }
}
</style>