<template>
  <div class="page-container">
    <div class="content-wrapper">
      <!-- 页面头部 -->
      <div class="page-header">
        <div class="header-left">
          <h2>竞赛列表</h2>
          <p>浏览所有可申请的竞赛项目</p>
        </div>
      </div>

      <!-- 筛选区域 -->
      <el-card class="filter-card">
        <el-form :model="filterForm" inline>
          <el-form-item label="竞赛类型">
            <el-select v-model="filterForm.type" placeholder="全部类型" clearable>
              <el-option label="学科竞赛" value="ACADEMIC" />
              <el-option label="科技创新" value="INNOVATION" />
              <el-option label="文体活动" value="CULTURAL" />
            </el-select>
          </el-form-item>
          <el-form-item label="竞赛级别">
            <el-select v-model="filterForm.level" placeholder="全部级别" clearable>
              <el-option label="国家级" value="NATIONAL" />
              <el-option label="省级" value="PROVINCIAL" />
              <el-option label="校级" value="SCHOOL" />
            </el-select>
          </el-form-item>
          <el-form-item label="状态">
            <el-select v-model="filterForm.status" placeholder="全部状态" clearable>
              <el-option label="报名中" value="OPEN" />
              <el-option label="进行中" value="ONGOING" />
              <el-option label="已结束" value="CLOSED" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="loadCompetitions">
              <el-icon><Search /></el-icon>
              搜索
            </el-button>
            <el-button @click="resetFilter">重置</el-button>
          </el-form-item>
        </el-form>
      </el-card>

      <!-- 竞赛列表 -->
      <div class="competitions-grid">
        <el-card
          v-for="competition in competitions"
          :key="competition.id"
          class="competition-card"
          shadow="hover"
        >
          <div class="competition-header">
            <div class="competition-title">
              <h3>{{ competition.name }}</h3>
              <div class="competition-tags">
                <el-tag :type="getTypeColor(competition.type)" size="small">
                  {{ getTypeText(competition.type) }}
                </el-tag>
                <el-tag :type="getLevelColor(competition.level)" size="small">
                  {{ competition.level }}
                </el-tag>
              </div>
            </div>
            <div class="competition-status">
              <el-tag :type="getStatusColor(competition.status)">
                {{ getStatusText(competition.status) }}
              </el-tag>
            </div>
          </div>

          <div class="competition-content">
            <p class="competition-description">
              {{ competition.description }}
            </p>
            
            <div class="competition-info">
              <div class="info-item">
                <el-icon><Calendar /></el-icon>
                <span>报名截止：{{ formatDate(competition.registrationDeadline) }}</span>
              </div>
              <div class="info-item">
                <el-icon><Trophy /></el-icon>
                <span>基础分值：{{ competition.baseScore }}分</span>
              </div>
              <div class="info-item">
                <el-icon><User /></el-icon>
                <span>已申请：{{ competition.applicationCount }}人</span>
              </div>
            </div>
          </div>

          <div class="competition-actions">
            <el-button type="text" @click="viewDetail(competition)">
              查看详情
            </el-button>
            <el-button
              v-if="competition.status === 'OPEN' && userStore.isStudent"
              type="primary"
              @click="applyCompetition(competition)"
            >
              立即申请
            </el-button>
          </div>
        </el-card>
      </div>

      <!-- 分页 -->
      <div class="pagination-wrapper">
        <el-pagination
          v-model:current-page="pagination.page"
          v-model:page-size="pagination.size"
          :total="pagination.total"
          :page-sizes="[12, 24, 48]"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="loadCompetitions"
          @current-change="loadCompetitions"
        />
      </div>
    </div>

    <!-- 竞赛详情对话框 -->
    <el-dialog
      v-model="detailDialogVisible"
      :title="selectedCompetition.name"
      width="60%"
      class="competition-detail-dialog"
    >
      <div class="detail-content" v-if="selectedCompetition.id">
        <div class="detail-header">
          <div class="detail-tags">
            <el-tag :type="getTypeColor(selectedCompetition.type)">
              {{ getTypeText(selectedCompetition.type) }}
            </el-tag>
            <el-tag :type="getLevelColor(selectedCompetition.level)">
              {{ selectedCompetition.level }}
            </el-tag>
            <el-tag :type="getStatusColor(selectedCompetition.status)">
              {{ getStatusText(selectedCompetition.status) }}
            </el-tag>
          </div>
        </div>

        <el-descriptions :column="2" border>
          <el-descriptions-item label="竞赛名称">
            {{ selectedCompetition.name }}
          </el-descriptions-item>
          <el-descriptions-item label="主办单位">
            {{ selectedCompetition.organizer }}
          </el-descriptions-item>
          <el-descriptions-item label="报名截止时间">
            {{ formatDate(selectedCompetition.registrationDeadline) }}
          </el-descriptions-item>
          <el-descriptions-item label="竞赛时间">
            {{ formatDate(selectedCompetition.competitionDate) }}
          </el-descriptions-item>
          <el-descriptions-item label="基础分值">
            {{ selectedCompetition.baseScore }}分
          </el-descriptions-item>
          <el-descriptions-item label="已申请人数">
            {{ selectedCompetition.applicationCount }}人
          </el-descriptions-item>
        </el-descriptions>

        <div class="detail-section">
          <h4>竞赛简介</h4>
          <p>{{ selectedCompetition.description }}</p>
        </div>

        <div class="detail-section" v-if="selectedCompetition.requirements">
          <h4>参赛要求</h4>
          <p>{{ selectedCompetition.requirements }}</p>
        </div>

        <div class="detail-section" v-if="selectedCompetition.awards">
          <h4>奖项设置</h4>
          <p>{{ selectedCompetition.awards }}</p>
        </div>
      </div>

      <template #footer>
        <div class="dialog-footer">
          <el-button @click="detailDialogVisible = false">关闭</el-button>
          <el-button
            v-if="selectedCompetition.status === 'OPEN' && userStore.isStudent"
            type="primary"
            @click="applyCompetition(selectedCompetition)"
          >
            立即申请
          </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { Search, Calendar, Trophy, User } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/user'
import dayjs from 'dayjs'

const router = useRouter()
const userStore = useUserStore()
const loading = ref(false)
const competitions = ref([])
const detailDialogVisible = ref(false)
const selectedCompetition = ref({})

const filterForm = reactive({
  type: '',
  level: '',
  status: ''
})

const pagination = reactive({
  page: 1,
  size: 12,
  total: 0
})

// 获取类型颜色
const getTypeColor = (type) => {
  const colors = {
    ACADEMIC: 'primary',
    INNOVATION: 'success',
    CULTURAL: 'warning'
  }
  return colors[type] || 'info'
}

// 获取类型文本
const getTypeText = (type) => {
  const texts = {
    ACADEMIC: '学科竞赛',
    INNOVATION: '科技创新',
    CULTURAL: '文体活动'
  }
  return texts[type] || type
}

// 获取级别颜色
const getLevelColor = (level) => {
  const colors = {
    NATIONAL: 'danger',
    PROVINCIAL: 'warning',
    SCHOOL: 'success'
  }
  return colors[level] || 'info'
}

// 获取状态颜色
const getStatusColor = (status) => {
  const colors = {
    OPEN: 'success',
    ONGOING: 'warning',
    CLOSED: 'info'
  }
  return colors[status] || 'info'
}

// 获取状态文本
const getStatusText = (status) => {
  const texts = {
    OPEN: '报名中',
    ONGOING: '进行中',
    CLOSED: '已结束'
  }
  return texts[status] || status
}

// 格式化日期
const formatDate = (date) => {
  return date ? dayjs(date).format('YYYY-MM-DD') : '-'
}

// 加载竞赛列表
const loadCompetitions = async () => {
  try {
    loading.value = true
    
    // 模拟数据
    const mockData = {
      content: [
        {
          id: 1,
          name: '全国大学生数学建模竞赛',
          type: 'ACADEMIC',
          level: 'NATIONAL',
          status: 'OPEN',
          description: '全国大学生数学建模竞赛是教育部高等教育司和中国工业与应用数学学会共同主办的面向全国大学生的群众性科技活动。',
          organizer: '教育部高等教育司',
          registrationDeadline: '2024-09-15',
          competitionDate: '2024-09-20',
          baseScore: 100,
          applicationCount: 156
        },
        {
          id: 2,
          name: 'ACM程序设计竞赛',
          type: 'ACADEMIC',
          level: 'PROVINCIAL',
          status: 'ONGOING',
          description: 'ACM国际大学生程序设计竞赛是世界上公认的规模最大、水平最高的国际大学生程序设计竞赛。',
          organizer: '省计算机学会',
          registrationDeadline: '2024-08-30',
          competitionDate: '2024-09-10',
          baseScore: 80,
          applicationCount: 89
        },
        {
          id: 3,
          name: '创新创业大赛',
          type: 'INNOVATION',
          level: 'SCHOOL',
          status: 'OPEN',
          description: '旨在培养大学生的创新精神和创业能力，展示创新创业成果。',
          organizer: '学校创新创业学院',
          registrationDeadline: '2024-10-01',
          competitionDate: '2024-10-15',
          baseScore: 60,
          applicationCount: 234
        }
      ],
      totalElements: 3
    }
    
    competitions.value = mockData.content
    pagination.total = mockData.totalElements
  } catch (error) {
    ElMessage.error('加载竞赛列表失败')
  } finally {
    loading.value = false
  }
}

// 重置筛选
const resetFilter = () => {
  filterForm.type = ''
  filterForm.level = ''
  filterForm.status = ''
  pagination.page = 1
  loadCompetitions()
}

// 查看详情
const viewDetail = (competition) => {
  selectedCompetition.value = competition
  detailDialogVisible.value = true
}

// 申请竞赛
const applyCompetition = (competition) => {
  detailDialogVisible.value = false
  router.push(`/applications/create?competitionId=${competition.id}`)
}

onMounted(() => {
  loadCompetitions()
})
</script>

<style lang="scss" scoped>
.page-header {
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

.filter-card {
  margin-bottom: 20px;
}

.competitions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
  
  .competition-card {
    height: 100%;
    display: flex;
    flex-direction: column;
    
    :deep(.el-card__body) {
      flex: 1;
      display: flex;
      flex-direction: column;
    }
    
    .competition-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 15px;
      
      .competition-title {
        flex: 1;
        
        h3 {
          margin: 0 0 8px 0;
          color: var(--el-text-color-primary);
          font-size: 18px;
          font-weight: 600;
          line-height: 1.4;
        }
        
        .competition-tags {
          display: flex;
          gap: 8px;
        }
      }
      
      .competition-status {
        margin-left: 15px;
      }
    }
    
    .competition-content {
      flex: 1;
      
      .competition-description {
        color: var(--el-text-color-regular);
        line-height: 1.6;
        margin-bottom: 15px;
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      
      .competition-info {
        .info-item {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 8px;
          color: var(--el-text-color-regular);
          font-size: 14px;
          
          .el-icon {
            color: var(--el-color-primary);
          }
          
          &:last-child {
            margin-bottom: 0;
          }
        }
      }
    }
    
    .competition-actions {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 15px;
      padding-top: 15px;
      border-top: 1px solid var(--el-border-color-lighter);
    }
  }
}

.pagination-wrapper {
  display: flex;
  justify-content: center;
}

.competition-detail-dialog {
  .detail-content {
    .detail-header {
      margin-bottom: 20px;
      
      .detail-tags {
        display: flex;
        gap: 10px;
      }
    }
    
    .detail-section {
      margin-top: 20px;
      
      h4 {
        margin: 0 0 10px 0;
        color: var(--el-text-color-primary);
        font-size: 16px;
        font-weight: 600;
      }
      
      p {
        margin: 0;
        color: var(--el-text-color-regular);
        line-height: 1.6;
      }
    }
  }
}

@media (max-width: 768px) {
  .competitions-grid {
    grid-template-columns: 1fr;
  }
  
  .competition-card {
    .competition-header {
      flex-direction: column;
      gap: 10px;
      
      .competition-status {
        margin-left: 0;
        align-self: flex-start;
      }
    }
  }
  
  .competition-detail-dialog {
    width: 90% !important;
  }
}
</style>