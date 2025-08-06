<template>
  <div class="applications-management">
    <div class="page-header">
      <h1>申请管理</h1>
      <p>管理和审核学生提交的各类申请</p>
    </div>

    <!-- 筛选和搜索 -->
    <div class="filters">
      <el-row :gutter="20">
        <el-col :span="6">
          <el-select v-model="filters.status" placeholder="申请状态" clearable>
            <el-option label="待审核" value="pending" />
            <el-option label="已通过" value="approved" />
            <el-option label="已拒绝" value="rejected" />
          </el-select>
        </el-col>
        <el-col :span="6">
          <el-select v-model="filters.type" placeholder="申请类型" clearable>
            <el-option label="奖学金申请" value="scholarship" />
            <el-option label="竞赛申请" value="competition" />
            <el-option label="实习申请" value="internship" />
          </el-select>
        </el-col>
        <el-col :span="8">
          <el-input
            v-model="filters.search"
            placeholder="搜索学生姓名或学号"
            prefix-icon="el-icon-search"
            clearable
          />
        </el-col>
        <el-col :span="4">
          <el-button type="primary" @click="loadApplications">搜索</el-button>
        </el-col>
      </el-row>
    </div>

    <!-- 申请列表 -->
    <div class="applications-table">
      <el-table :data="applications" v-loading="loading" stripe>
        <el-table-column prop="id" label="申请ID" width="80" />
        <el-table-column prop="studentName" label="学生姓名" width="120" />
        <el-table-column prop="studentId" label="学号" width="120" />
        <el-table-column prop="type" label="申请类型" width="120">
          <template #default="scope">
            <el-tag :type="getTypeTagType(scope.row.type)">
              {{ getTypeLabel(scope.row.type) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="title" label="申请标题" min-width="200" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="scope">
            <el-tag :type="getStatusTagType(scope.row.status)">
              {{ getStatusLabel(scope.row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="submitTime" label="提交时间" width="180" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="scope">
            <el-button size="small" @click="viewApplication(scope.row)">
              查看详情
            </el-button>
            <el-button
              v-if="scope.row.status === 'pending'"
              size="small"
              type="success"
              @click="approveApplication(scope.row)"
            >
              通过
            </el-button>
            <el-button
              v-if="scope.row.status === 'pending'"
              size="small"
              type="danger"
              @click="rejectApplication(scope.row)"
            >
              拒绝
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div class="pagination">
        <el-pagination
          v-model:current-page="pagination.page"
          v-model:page-size="pagination.size"
          :total="pagination.total"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="loadApplications"
          @current-change="loadApplications"
        />
      </div>
    </div>

    <!-- 申请详情对话框 -->
    <el-dialog
      v-model="detailDialog.visible"
      title="申请详情"
      width="60%"
      :before-close="closeDetailDialog"
    >
      <div v-if="detailDialog.application" class="application-detail">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="申请ID">
            {{ detailDialog.application.id }}
          </el-descriptions-item>
          <el-descriptions-item label="学生姓名">
            {{ detailDialog.application.studentName }}
          </el-descriptions-item>
          <el-descriptions-item label="学号">
            {{ detailDialog.application.studentId }}
          </el-descriptions-item>
          <el-descriptions-item label="申请类型">
            <el-tag :type="getTypeTagType(detailDialog.application.type)">
              {{ getTypeLabel(detailDialog.application.type) }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="申请标题" :span="2">
            {{ detailDialog.application.title }}
          </el-descriptions-item>
          <el-descriptions-item label="申请内容" :span="2">
            <div class="content-text">
              {{ detailDialog.application.content }}
            </div>
          </el-descriptions-item>
          <el-descriptions-item label="提交时间">
            {{ detailDialog.application.submitTime }}
          </el-descriptions-item>
          <el-descriptions-item label="当前状态">
            <el-tag :type="getStatusTagType(detailDialog.application.status)">
              {{ getStatusLabel(detailDialog.application.status) }}
            </el-tag>
          </el-descriptions-item>
        </el-descriptions>

        <!-- 审核操作 -->
        <div v-if="detailDialog.application.status === 'pending'" class="review-actions">
          <h4>审核操作</h4>
          <el-form :model="reviewForm" label-width="80px">
            <el-form-item label="审核意见">
              <el-input
                v-model="reviewForm.comment"
                type="textarea"
                :rows="4"
                placeholder="请输入审核意见"
              />
            </el-form-item>
            <el-form-item>
              <el-button type="success" @click="submitReview('approved')">
                通过申请
              </el-button>
              <el-button type="danger" @click="submitReview('rejected')">
                拒绝申请
              </el-button>
            </el-form-item>
          </el-form>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

// 响应式数据
const loading = ref(false)
const applications = ref([])

const filters = reactive({
  status: '',
  type: '',
  search: ''
})

const pagination = reactive({
  page: 1,
  size: 20,
  total: 0
})

const detailDialog = reactive({
  visible: false,
  application: null
})

const reviewForm = reactive({
  comment: ''
})

// 方法
const loadApplications = async () => {
  loading.value = true
  try {
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // 模拟数据
    applications.value = [
      {
        id: 1,
        studentName: '张三',
        studentId: '2021001',
        type: 'scholarship',
        title: '国家奖学金申请',
        status: 'pending',
        submitTime: '2024-01-15 10:30:00',
        content: '我在学习和科研方面表现优秀，希望申请国家奖学金...'
      },
      {
        id: 2,
        studentName: '李四',
        studentId: '2021002',
        type: 'competition',
        title: 'ACM程序设计竞赛申请',
        status: 'approved',
        submitTime: '2024-01-14 14:20:00',
        content: '希望参加ACM程序设计竞赛，提升编程能力...'
      }
    ]
    
    pagination.total = 50
  } catch (error) {
    ElMessage.error('加载申请列表失败')
  } finally {
    loading.value = false
  }
}

const viewApplication = (application) => {
  detailDialog.application = application
  detailDialog.visible = true
}

const closeDetailDialog = () => {
  detailDialog.visible = false
  detailDialog.application = null
  reviewForm.comment = ''
}

const approveApplication = async (application) => {
  try {
    await ElMessageBox.confirm('确认通过此申请？', '确认操作', {
      type: 'warning'
    })
    
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 500))
    
    application.status = 'approved'
    ElMessage.success('申请已通过')
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('操作失败')
    }
  }
}

const rejectApplication = async (application) => {
  try {
    await ElMessageBox.confirm('确认拒绝此申请？', '确认操作', {
      type: 'warning'
    })
    
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 500))
    
    application.status = 'rejected'
    ElMessage.success('申请已拒绝')
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('操作失败')
    }
  }
}

const submitReview = async (status) => {
  try {
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 500))
    
    detailDialog.application.status = status
    ElMessage.success(status === 'approved' ? '申请已通过' : '申请已拒绝')
    closeDetailDialog()
    loadApplications()
  } catch (error) {
    ElMessage.error('操作失败')
  }
}

// 辅助方法
const getTypeLabel = (type) => {
  const labels = {
    scholarship: '奖学金申请',
    competition: '竞赛申请',
    internship: '实习申请'
  }
  return labels[type] || type
}

const getTypeTagType = (type) => {
  const types = {
    scholarship: 'success',
    competition: 'primary',
    internship: 'warning'
  }
  return types[type] || ''
}

const getStatusLabel = (status) => {
  const labels = {
    pending: '待审核',
    approved: '已通过',
    rejected: '已拒绝'
  }
  return labels[status] || status
}

const getStatusTagType = (status) => {
  const types = {
    pending: 'warning',
    approved: 'success',
    rejected: 'danger'
  }
  return types[status] || ''
}

// 生命周期
onMounted(() => {
  loadApplications()
})
</script>

<style scoped>
.applications-management {
  padding: 20px;
}

.page-header {
  margin-bottom: 20px;
}

.page-header h1 {
  margin: 0 0 8px 0;
  color: #303133;
}

.page-header p {
  margin: 0;
  color: #606266;
}

.filters {
  margin-bottom: 20px;
  padding: 20px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.applications-table {
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.pagination {
  padding: 20px;
  text-align: right;
  border-top: 1px solid #ebeef5;
}

.application-detail {
  max-height: 60vh;
  overflow-y: auto;
}

.content-text {
  max-height: 200px;
  overflow-y: auto;
  padding: 8px;
  background: #f5f7fa;
  border-radius: 4px;
  white-space: pre-wrap;
}

.review-actions {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #ebeef5;
}

.review-actions h4 {
  margin: 0 0 15px 0;
  color: #303133;
}
</style>