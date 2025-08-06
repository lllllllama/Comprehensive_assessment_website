<template>
  <div class="competitions-management">
    <div class="page-header">
      <h1>竞赛管理</h1>
      <p>管理系统中的各类竞赛活动</p>
    </div>

    <!-- 操作栏 -->
    <div class="actions-bar">
      <el-button type="primary" @click="showCreateDialog">
        <el-icon><Plus /></el-icon>
        创建竞赛
      </el-button>
      <div class="search-box">
        <el-input
          v-model="searchKeyword"
          placeholder="搜索竞赛名称"
          prefix-icon="el-icon-search"
          clearable
          @keyup.enter="loadCompetitions"
        />
        <el-button type="primary" @click="loadCompetitions">搜索</el-button>
      </div>
    </div>

    <!-- 竞赛列表 -->
    <div class="competitions-table">
      <el-table :data="competitions" v-loading="loading" stripe>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="竞赛名称" min-width="200" />
        <el-table-column prop="type" label="竞赛类型" width="120">
          <template #default="scope">
            <el-tag :type="getTypeTagType(scope.row.type)">
              {{ getTypeLabel(scope.row.type) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="scope">
            <el-tag :type="getStatusTagType(scope.row.status)">
              {{ getStatusLabel(scope.row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="registrationStart" label="报名开始" width="120" />
        <el-table-column prop="registrationEnd" label="报名截止" width="120" />
        <el-table-column prop="participantCount" label="参与人数" width="100" />
        <el-table-column label="操作" width="250" fixed="right">
          <template #default="scope">
            <el-button size="small" @click="viewCompetition(scope.row)">
              查看详情
            </el-button>
            <el-button size="small" type="primary" @click="editCompetition(scope.row)">
              编辑
            </el-button>
            <el-button
              size="small"
              :type="scope.row.status === 'active' ? 'warning' : 'success'"
              @click="toggleCompetitionStatus(scope.row)"
            >
              {{ scope.row.status === 'active' ? '暂停' : '启用' }}
            </el-button>
            <el-button
              size="small"
              type="danger"
              @click="deleteCompetition(scope.row)"
            >
              删除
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
          @size-change="loadCompetitions"
          @current-change="loadCompetitions"
        />
      </div>
    </div>

    <!-- 创建/编辑竞赛对话框 -->
    <el-dialog
      v-model="competitionDialog.visible"
      :title="competitionDialog.isEdit ? '编辑竞赛' : '创建竞赛'"
      width="60%"
      :before-close="closeCompetitionDialog"
    >
      <el-form
        ref="competitionFormRef"
        :model="competitionForm"
        :rules="competitionRules"
        label-width="120px"
      >
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="竞赛名称" prop="name">
              <el-input v-model="competitionForm.name" placeholder="请输入竞赛名称" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="竞赛类型" prop="type">
              <el-select v-model="competitionForm.type" placeholder="请选择竞赛类型">
                <el-option label="编程竞赛" value="programming" />
                <el-option label="数学竞赛" value="mathematics" />
                <el-option label="创新创业" value="innovation" />
                <el-option label="学科竞赛" value="academic" />
                <el-option label="其他" value="other" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <el-form-item label="竞赛描述" prop="description">
          <el-input
            v-model="competitionForm.description"
            type="textarea"
            :rows="4"
            placeholder="请输入竞赛描述"
          />
        </el-form-item>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="报名开始时间" prop="registrationStart">
              <el-date-picker
                v-model="competitionForm.registrationStart"
                type="datetime"
                placeholder="选择报名开始时间"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="报名截止时间" prop="registrationEnd">
              <el-date-picker
                v-model="competitionForm.registrationEnd"
                type="datetime"
                placeholder="选择报名截止时间"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="最大参与人数" prop="maxParticipants">
              <el-input-number
                v-model="competitionForm.maxParticipants"
                :min="1"
                :max="10000"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="竞赛状态" prop="status">
              <el-select v-model="competitionForm.status" placeholder="请选择状态">
                <el-option label="活跃" value="active" />
                <el-option label="暂停" value="inactive" />
                <el-option label="已结束" value="ended" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>

      <template #footer>
        <el-button @click="closeCompetitionDialog">取消</el-button>
        <el-button type="primary" @click="saveCompetition">
          {{ competitionDialog.isEdit ? '更新' : '创建' }}
        </el-button>
      </template>
    </el-dialog>

    <!-- 竞赛详情对话框 -->
    <el-dialog
      v-model="detailDialog.visible"
      title="竞赛详情"
      width="70%"
      :before-close="closeDetailDialog"
    >
      <div v-if="detailDialog.competition" class="competition-detail">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="竞赛ID">
            {{ detailDialog.competition.id }}
          </el-descriptions-item>
          <el-descriptions-item label="竞赛名称">
            {{ detailDialog.competition.name }}
          </el-descriptions-item>
          <el-descriptions-item label="竞赛类型">
            <el-tag :type="getTypeTagType(detailDialog.competition.type)">
              {{ getTypeLabel(detailDialog.competition.type) }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="当前状态">
            <el-tag :type="getStatusTagType(detailDialog.competition.status)">
              {{ getStatusLabel(detailDialog.competition.status) }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="参与人数">
            {{ detailDialog.competition.participantCount }}
          </el-descriptions-item>
          <el-descriptions-item label="最大人数">
            {{ detailDialog.competition.maxParticipants }}
          </el-descriptions-item>
          <el-descriptions-item label="竞赛描述" :span="2">
            <div class="content-text">
              {{ detailDialog.competition.description }}
            </div>
          </el-descriptions-item>
        </el-descriptions>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'

// 响应式数据
const loading = ref(false)
const competitions = ref([])
const searchKeyword = ref('')

const pagination = reactive({
  page: 1,
  size: 20,
  total: 0
})

const competitionDialog = reactive({
  visible: false,
  isEdit: false
})

const detailDialog = reactive({
  visible: false,
  competition: null
})

const competitionForm = reactive({
  name: '',
  type: '',
  description: '',
  registrationStart: '',
  registrationEnd: '',
  maxParticipants: 100,
  status: 'active'
})

const competitionRules = {
  name: [{ required: true, message: '请输入竞赛名称', trigger: 'blur' }],
  type: [{ required: true, message: '请选择竞赛类型', trigger: 'change' }],
  description: [{ required: true, message: '请输入竞赛描述', trigger: 'blur' }]
}

const competitionFormRef = ref()

// 方法
const loadCompetitions = async () => {
  loading.value = true
  try {
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // 模拟数据
    competitions.value = [
      {
        id: 1,
        name: 'ACM程序设计竞赛',
        type: 'programming',
        status: 'active',
        registrationStart: '2024-01-01',
        registrationEnd: '2024-01-31',
        participantCount: 45,
        maxParticipants: 100,
        description: '面向全校学生的程序设计竞赛'
      },
      {
        id: 2,
        name: '数学建模竞赛',
        type: 'mathematics',
        status: 'active',
        registrationStart: '2024-01-15',
        registrationEnd: '2024-02-15',
        participantCount: 30,
        maxParticipants: 60,
        description: '全国大学生数学建模竞赛校内选拔赛'
      }
    ]
    
    pagination.total = 50
  } catch (error) {
    ElMessage.error('加载竞赛列表失败')
  } finally {
    loading.value = false
  }
}

const showCreateDialog = () => {
  resetCompetitionForm()
  competitionDialog.isEdit = false
  competitionDialog.visible = true
}

const editCompetition = (competition) => {
  Object.assign(competitionForm, competition)
  competitionDialog.isEdit = true
  competitionDialog.visible = true
}

const closeCompetitionDialog = () => {
  competitionDialog.visible = false
  resetCompetitionForm()
}

const resetCompetitionForm = () => {
  Object.assign(competitionForm, {
    name: '',
    type: '',
    description: '',
    registrationStart: '',
    registrationEnd: '',
    maxParticipants: 100,
    status: 'active'
  })
  competitionFormRef.value?.clearValidate()
}

const saveCompetition = async () => {
  try {
    await competitionFormRef.value.validate()
    
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 500))
    
    ElMessage.success(competitionDialog.isEdit ? '竞赛更新成功' : '竞赛创建成功')
    closeCompetitionDialog()
    loadCompetitions()
  } catch (error) {
    if (error !== false) {
      ElMessage.error('保存失败')
    }
  }
}

const viewCompetition = (competition) => {
  detailDialog.competition = competition
  detailDialog.visible = true
}

const closeDetailDialog = () => {
  detailDialog.visible = false
  detailDialog.competition = null
}

const toggleCompetitionStatus = async (competition) => {
  try {
    const newStatus = competition.status === 'active' ? 'inactive' : 'active'
    const action = newStatus === 'active' ? '启用' : '暂停'
    
    await ElMessageBox.confirm(`确认${action}此竞赛？`, '确认操作', {
      type: 'warning'
    })
    
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 500))
    
    competition.status = newStatus
    ElMessage.success(`竞赛已${action}`)
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('操作失败')
    }
  }
}

const deleteCompetition = async (competition) => {
  try {
    await ElMessageBox.confirm('确认删除此竞赛？删除后无法恢复！', '确认删除', {
      type: 'error'
    })
    
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const index = competitions.value.findIndex(c => c.id === competition.id)
    if (index > -1) {
      competitions.value.splice(index, 1)
    }
    
    ElMessage.success('竞赛已删除')
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败')
    }
  }
}

// 辅助方法
const getTypeLabel = (type) => {
  const labels = {
    programming: '编程竞赛',
    mathematics: '数学竞赛',
    innovation: '创新创业',
    academic: '学科竞赛',
    other: '其他'
  }
  return labels[type] || type
}

const getTypeTagType = (type) => {
  const types = {
    programming: 'primary',
    mathematics: 'success',
    innovation: 'warning',
    academic: 'info',
    other: ''
  }
  return types[type] || ''
}

const getStatusLabel = (status) => {
  const labels = {
    active: '活跃',
    inactive: '暂停',
    ended: '已结束'
  }
  return labels[status] || status
}

const getStatusTagType = (status) => {
  const types = {
    active: 'success',
    inactive: 'warning',
    ended: 'info'
  }
  return types[status] || ''
}

// 生命周期
onMounted(() => {
  loadCompetitions()
})
</script>

<style scoped>
.competitions-management {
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

.actions-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding: 20px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.search-box {
  display: flex;
  gap: 10px;
}

.search-box .el-input {
  width: 300px;
}

.competitions-table {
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

.competition-detail {
  max-height: 70vh;
  overflow-y: auto;
}

.content-text {
  max-height: 150px;
  overflow-y: auto;
  padding: 8px;
  background: #f5f7fa;
  border-radius: 4px;
  white-space: pre-wrap;
}
</style>