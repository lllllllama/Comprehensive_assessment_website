<template>
  <div class="page-container">
    <div class="content-wrapper">
      <!-- 页面头部 -->
      <div class="page-header">
        <div class="header-left">
          <h2>积分排行榜</h2>
          <p>查看学生综合评价积分排名</p>
        </div>
        <div class="header-right">
          <el-select v-model="selectedPeriod" @change="loadLeaderboard">
            <el-option label="本学期" value="current" />
            <el-option label="本学年" value="year" />
            <el-option label="全部" value="all" />
          </el-select>
        </div>
      </div>

      <!-- 统计卡片 -->
      <div class="stats-section">
        <el-row :gutter="20">
          <el-col :xs="24" :sm="8">
            <el-card class="stat-card">
              <div class="stat-content">
                <div class="stat-icon">
                  <el-icon :size="30" color="#409eff">
                    <Trophy />
                  </el-icon>
                </div>
                <div class="stat-info">
                  <div class="stat-value">{{ myRank || '-' }}</div>
                  <div class="stat-label">我的排名</div>
                </div>
              </div>
            </el-card>
          </el-col>
          <el-col :xs="24" :sm="8">
            <el-card class="stat-card">
              <div class="stat-content">
                <div class="stat-icon">
                  <el-icon :size="30" color="#67c23a">
                    <Star />
                  </el-icon>
                </div>
                <div class="stat-info">
                  <div class="stat-value">{{ myScore || 0 }}</div>
                  <div class="stat-label">我的积分</div>
                </div>
              </div>
            </el-card>
          </el-col>
          <el-col :xs="24" :sm="8">
            <el-card class="stat-card">
              <div class="stat-content">
                <div class="stat-icon">
                  <el-icon :size="30" color="#e6a23c">
                    <User />
                  </el-icon>
                </div>
                <div class="stat-info">
                  <div class="stat-value">{{ totalStudents }}</div>
                  <div class="stat-label">参与人数</div>
                </div>
              </div>
            </el-card>
          </el-col>
        </el-row>
      </div>

      <!-- 排行榜 -->
      <el-card class="leaderboard-card">
        <template #header>
          <div class="card-header">
            <h3>排行榜</h3>
            <el-button @click="loadLeaderboard" :loading="loading">
              <el-icon><Refresh /></el-icon>
              刷新
            </el-button>
          </div>
        </template>

        <el-table
          v-loading="loading"
          :data="leaderboard"
          stripe
          style="width: 100%"
        >
          <el-table-column label="排名" width="80" align="center">
            <template #default="{ $index }">
              <div class="rank-cell">
                <el-icon
                  v-if="$index < 3"
                  :size="20"
                  :color="getRankColor($index)"
                >
                  <Trophy />
                </el-icon>
                <span v-else class="rank-number">{{ $index + 1 }}</span>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="学生信息" min-width="200">
            <template #default="{ row }">
              <div class="student-info">
                <el-avatar :size="40" :src="row.avatar">
                  {{ row.realName?.charAt(0) }}
                </el-avatar>
                <div class="student-details">
                  <div class="student-name">{{ row.realName }}</div>
                  <div class="student-id">{{ row.studentId }}</div>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column prop="major" label="专业" width="150" />
          <el-table-column prop="class" label="班级" width="120" />
          
          <el-table-column label="总积分" width="120" align="center">
            <template #default="{ row }">
              <div class="score-cell">
                <span class="score-value">{{ row.totalScore }}</span>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="竞赛获奖" width="100" align="center">
            <template #default="{ row }">
              <el-tag type="success" size="small">
                {{ row.competitionCount }}项
              </el-tag>
            </template>
          </el-table-column>

          <el-table-column label="最近更新" width="150">
            <template #default="{ row }">
              {{ formatDate(row.lastUpdate) }}
            </template>
          </el-table-column>

          <el-table-column label="操作" width="100" fixed="right">
            <template #default="{ row }">
              <el-button
                type="text"
                size="small"
                @click="viewProfile(row)"
              >
                查看详情
              </el-button>
            </template>
          </el-table-column>
        </el-table>

        <!-- 分页 -->
        <div class="pagination-wrapper">
          <el-pagination
            v-model:current-page="pagination.page"
            v-model:page-size="pagination.size"
            :total="pagination.total"
            :page-sizes="[20, 50, 100]"
            layout="total, sizes, prev, pager, next, jumper"
            @size-change="loadLeaderboard"
            @current-change="loadLeaderboard"
          />
        </div>
      </el-card>
    </div>

    <!-- 学生详情对话框 -->
    <el-dialog
      v-model="profileDialogVisible"
      :title="selectedStudent.realName + ' - 详细信息'"
      width="60%"
    >
      <div class="profile-content" v-if="selectedStudent.id">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="姓名">
            {{ selectedStudent.realName }}
          </el-descriptions-item>
          <el-descriptions-item label="学号">
            {{ selectedStudent.studentId }}
          </el-descriptions-item>
          <el-descriptions-item label="专业">
            {{ selectedStudent.major }}
          </el-descriptions-item>
          <el-descriptions-item label="班级">
            {{ selectedStudent.class }}
          </el-descriptions-item>
          <el-descriptions-item label="总积分">
            <span class="score-highlight">{{ selectedStudent.totalScore }}</span>
          </el-descriptions-item>
          <el-descriptions-item label="排名">
            第 {{ selectedStudent.rank }} 名
          </el-descriptions-item>
        </el-descriptions>

        <div class="achievements-section">
          <h4>获奖记录</h4>
          <el-table :data="selectedStudent.achievements" size="small">
            <el-table-column prop="competitionName" label="竞赛名称" />
            <el-table-column prop="award" label="获奖等级" width="120">
              <template #default="{ row }">
                <el-tag :type="getAwardType(row.award)" size="small">
                  {{ row.award }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="score" label="得分" width="80" align="center" />
            <el-table-column prop="date" label="获奖时间" width="120" />
          </el-table>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { Trophy, Star, User, Refresh } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/user'
import dayjs from 'dayjs'

const userStore = useUserStore()
const loading = ref(false)
const selectedPeriod = ref('current')
const leaderboard = ref([])
const profileDialogVisible = ref(false)
const selectedStudent = ref({})

const pagination = reactive({
  page: 1,
  size: 20,
  total: 0
})

// 我的排名和积分
const myRank = computed(() => {
  if (!userStore.user?.id) return null
  const index = leaderboard.value.findIndex(item => item.userId === userStore.user.id)
  return index >= 0 ? index + 1 : null
})

const myScore = computed(() => {
  if (!userStore.user?.id) return 0
  const myData = leaderboard.value.find(item => item.userId === userStore.user.id)
  return myData?.totalScore || 0
})

const totalStudents = computed(() => pagination.total)

// 获取排名颜色
const getRankColor = (index) => {
  const colors = ['#ffd700', '#c0c0c0', '#cd7f32'] // 金银铜
  return colors[index] || '#409eff'
}

// 获取奖项类型
const getAwardType = (award) => {
  if (award?.includes('一等奖')) return 'danger'
  if (award?.includes('二等奖')) return 'warning'
  if (award?.includes('三等奖')) return 'success'
  return 'info'
}

// 格式化日期
const formatDate = (date) => {
  return date ? dayjs(date).format('MM-DD') : '-'
}

// 加载排行榜数据
const loadLeaderboard = async () => {
  try {
    loading.value = true
    
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // 模拟数据
    const mockData = {
      content: [
        {
          id: 1,
          userId: 1,
          realName: '张三',
          studentId: '2021001',
          major: '计算机科学与技术',
          class: '计科21-1',
          totalScore: 285,
          competitionCount: 5,
          lastUpdate: '2024-01-15',
          rank: 1,
          achievements: [
            { competitionName: '全国大学生数学建模竞赛', award: '一等奖', score: 100, date: '2024-01-10' },
            { competitionName: 'ACM程序设计竞赛', award: '二等奖', score: 85, date: '2024-01-05' }
          ]
        },
        {
          id: 2,
          userId: 2,
          realName: '李四',
          studentId: '2021002',
          major: '软件工程',
          class: '软工21-2',
          totalScore: 260,
          competitionCount: 4,
          lastUpdate: '2024-01-14',
          rank: 2,
          achievements: [
            { competitionName: '创新创业大赛', award: '一等奖', score: 90, date: '2024-01-12' }
          ]
        },
        {
          id: 3,
          userId: 3,
          realName: '王五',
          studentId: '2021003',
          major: '电子信息工程',
          class: '电信21-1',
          totalScore: 240,
          competitionCount: 3,
          lastUpdate: '2024-01-13',
          rank: 3,
          achievements: []
        }
      ],
      totalElements: 156
    }
    
    leaderboard.value = mockData.content
    pagination.total = mockData.totalElements
  } catch (error) {
    ElMessage.error('加载排行榜失败')
  } finally {
    loading.value = false
  }
}

// 查看学生详情
const viewProfile = (student) => {
  selectedStudent.value = student
  profileDialogVisible.value = true
}

onMounted(() => {
  loadLeaderboard()
})
</script>

<style lang="scss" scoped>
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  
  .header-left {
    h2 {
      margin: 0 0 5px 0;
      color: var(--el-text-color-primary);
      font-size: 24px;
      font-weight: 600;
    }
    
    p {
      margin: 0;
      color: var(--el-text-color-regular);
      font-size: 14px;
    }
  }
}

.stats-section {
  margin-bottom: 20px;
  
  .stat-card {
    height: 100px;
    
    :deep(.el-card__body) {
      padding: 20px;
      height: 100%;
      display: flex;
      align-items: center;
    }
  }
  
  .stat-content {
    display: flex;
    align-items: center;
    width: 100%;
    
    .stat-icon {
      margin-right: 15px;
    }
    
    .stat-info {
      flex: 1;
      
      .stat-value {
        font-size: 24px;
        font-weight: 600;
        color: var(--el-text-color-primary);
        line-height: 1;
        margin-bottom: 5px;
      }
      
      .stat-label {
        font-size: 14px;
        color: var(--el-text-color-regular);
      }
    }
  }
}

.leaderboard-card {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    
    h3 {
      margin: 0;
      color: var(--el-text-color-primary);
    }
  }
  
  .rank-cell {
    display: flex;
    justify-content: center;
    align-items: center;
    
    .rank-number {
      font-weight: 600;
      font-size: 16px;
      color: var(--el-text-color-primary);
    }
  }
  
  .student-info {
    display: flex;
    align-items: center;
    gap: 12px;
    
    .student-details {
      .student-name {
        font-weight: 600;
        color: var(--el-text-color-primary);
        margin-bottom: 4px;
      }
      
      .student-id {
        font-size: 12px;
        color: var(--el-text-color-regular);
      }
    }
  }
  
  .score-cell {
    .score-value {
      font-size: 18px;
      font-weight: 600;
      color: var(--el-color-primary);
    }
  }
}

.pagination-wrapper {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

.profile-content {
  .score-highlight {
    font-size: 18px;
    font-weight: 600;
    color: var(--el-color-primary);
  }
  
  .achievements-section {
    margin-top: 20px;
    
    h4 {
      margin: 0 0 15px 0;
      color: var(--el-text-color-primary);
    }
  }
}

@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }
  
  .stats-section {
    .stat-card {
      margin-bottom: 15px;
    }
  }
}
</style>