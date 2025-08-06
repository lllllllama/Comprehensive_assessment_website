<template>
  <div class="page-container">
    <div class="content-wrapper">
      <!-- 页面头部 -->
      <div class="page-header">
        <div class="header-left">
          <h2>我的申请</h2>
          <p>管理您的竞赛申请记录</p>
        </div>
        <div class="header-right">
          <el-button type="primary" @click="$router.push('/applications/create')">
            <el-icon><Plus /></el-icon>
            新建申请
          </el-button>
        </div>
      </div>

      <!-- 筛选区域 -->
      <el-card class="filter-card">
        <el-form :model="filterForm" inline>
          <el-form-item label="状态">
            <el-select v-model="filterForm.status" placeholder="全部状态" clearable>
              <el-option label="待审核" value="PENDING" />
              <el-option label="已通过" value="APPROVED" />
              <el-option label="已拒绝" value="REJECTED" />
            </el-select>
          </el-form-item>
          <el-form-item label="竞赛类型">
            <el-select v-model="filterForm.competitionType" placeholder="全部类型" clearable>
              <el-option label="学科竞赛" value="ACADEMIC" />
              <el-option label="科技创新" value="INNOVATION" />
              <el-option label="文体活动" value="CULTURAL" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="loadApplications">
              <el-icon><Search /></el-icon>
              搜索
            </el-button>
            <el-button @click="resetFilter">重置</el-button>
          </el-form-item>
        </el-form>
      </el-card>

      <!-- 申请列表 -->
      <el-card class="table-card">
        <el-table
          v-loading="loading"
          :data="applications"
          stripe
          style="width: 100%"
        >
          <el-table-column prop="competitionName" label="竞赛名称" min-width="200">
            <template #default="{ row }">
              <div class="competition-info">
                <div class="competition-name">{{ row.competitionName }}</div>
                <div class="competition-level">{{ row.competitionLevel }}</div>
              </div>
            </template>
          </el-table-column>
          
          <el-table-column prop="award" label="获奖情况" width="120">
            <template #default="{ row }">
              <el-tag :type="getAwardType(row.award)">
                {{ row.award }}
              </el-tag>
            </template>
          </el-table-column>
          
          <el-table-column prop="score" label="得分" width="80" align="center">
            <template #default="{ row }">
              <span class="score-text">{{ row.score || '-' }}</span>
            </template>
          </el-table-column>
          
          <el-table-column prop="status" label="状态" width="100" align="center">
            <template #default="{ row }">
              <el-tag :type="getStatusType(row.status)">
                {{ getStatusText(row.status) }}
              </el-tag>
            </template>
          </el-table-column>
          
          <el-table-column prop="submitTime" label="提交时间" width="180">
            <template #default="{ row }">
              {{ formatDate(row.submitTime) }}
            </template>
          </el-table-column>
          
          <el-table-column label="操作" width="200" fixed="right">
            <template #default="{ row }">
              <el-button
                type="primary"
                size="small"
                @click="viewDetail(row)"
              >
                查看详情
              </el-button>
              <el-button
                v-if="row.status === 'PENDING'"
                type="warning"
                size="small"
                @click="editApplication(row)"
              >
                编辑
              </el-button>
              <el-button
                v-if="row.status === 'PENDING'"
                type="danger"
                size="small"
                @click="deleteApplication(row)"
              >
                删除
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
            :page-sizes="[10, 20, 50]"
            layout="total, sizes, prev, pager, next, jumper"
            @size-change="loadApplications"
            @current-change="loadApplications"
          />
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Search } from '@element-plus/icons-vue'
import { applicationApi } from '@/api/application'
import dayjs from 'dayjs'

const router = useRouter()
const loading = ref(false)
const applications = ref([])

const filterForm = reactive({
  status: '',
  competitionType: ''
})

const pagination = reactive({
  page: 1,
  size: 10,
  total: 0
})

// 获取状态类型
const getStatusType = (status) => {
  const types = {
    PENDING: 'warning',
    APPROVED: 'success',
    REJECTED: 'danger'
  }
  return types[status] || 'info'
}

// 获取状态文本
const getStatusText = (status) => {
  const texts = {
    PENDING: '待审核',
    APPROVED: '已通过',
    REJECTED: '已拒绝'
  }
  return texts[status] || status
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
  return date ? dayjs(date).format('YYYY-MM-DD HH:mm') : '-'
}

// 加载申请列表
const loadApplications = async () => {
  try {
    loading.value = true
    const params = {
      page: pagination.page - 1,
      size: pagination.size,
      ...filterForm
    }
    
    const response = await applicationApi.getMyApplications(params)
    
    if (response.data.code === 200) {
      applications.value = response.data.data.content || []
      pagination.total = response.data.data.totalElements || 0
    } else {
      ElMessage.error(response.data.message || '加载申请列表失败')
    }
  } catch (error) {
    console.error('加载申请列表失败:', error)
    ElMessage.error('加载申请列表失败')
  } finally {
    loading.value = false
  }
}

// 重置筛选
const resetFilter = () => {
  filterForm.status = ''
  filterForm.competitionType = ''
  pagination.page = 1
  loadApplications()
}

// 查看详情
const viewDetail = (row) => {
  router.push(`/applications/${row.id}`)
}

// 编辑申请
const editApplication = (row) => {
  router.push(`/applications/create?id=${row.id}`)
}

// 删除申请
const deleteApplication = async (row) => {
  try {
    await ElMessageBox.confirm(
      '确定要删除这个申请吗？删除后无法恢复。',
      '确认删除',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    
    loading.value = true
    await applicationApi.deleteApplication(row.id)
    ElMessage.success('删除成功')
    loadApplications()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败')
    }
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadApplications()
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

.filter-card {
  margin-bottom: 20px;
  
  .el-form {
    margin-bottom: 0;
  }
}

.table-card {
  .competition-info {
    .competition-name {
      font-weight: 600;
      color: var(--el-text-color-primary);
      margin-bottom: 4px;
    }
    
    .competition-level {
      font-size: 12px;
      color: var(--el-text-color-regular);
    }
  }
  
  .score-text {
    font-weight: 600;
    color: var(--el-color-primary);
  }
}

.pagination-wrapper {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }
  
  .filter-card {
    :deep(.el-form) {
      .el-form-item {
        margin-right: 0;
        margin-bottom: 15px;
      }
    }
  }
}
</style>