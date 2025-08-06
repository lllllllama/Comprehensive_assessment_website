<template>
  <div class="competitions-page">
    <div class="page-header">
      <h2>竞赛管理</h2>
      <p>管理系统中的各类竞赛活动</p>
    </div>

    <div class="content-card">
      <div class="actions">
        <el-button type="primary" @click="showCreateDialog">
          <el-icon><Plus /></el-icon>
          创建竞赛
        </el-button>
        <el-input
          v-model="searchText"
          placeholder="搜索竞赛名称"
          style="width: 300px; margin-left: 20px;"
          clearable
        />
      </div>

      <el-table :data="competitions" style="width: 100%; margin-top: 20px;">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="竞赛名称" width="200" />
        <el-table-column prop="type" label="类型" width="120" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="scope">
            <el-tag :type="scope.row.status === 'active' ? 'success' : 'warning'">
              {{ scope.row.status === 'active' ? '活跃' : '暂停' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="participants" label="参与人数" width="100" />
        <el-table-column label="操作" width="200">
          <template #default="scope">
            <el-button size="small" @click="editCompetition(scope.row)">编辑</el-button>
            <el-button size="small" type="danger" @click="deleteCompetition(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 创建/编辑对话框 -->
    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑竞赛' : '创建竞赛'" width="500px">
      <el-form :model="form" label-width="100px">
        <el-form-item label="竞赛名称">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="竞赛类型">
          <el-select v-model="form.type" style="width: 100%;">
            <el-option label="编程竞赛" value="programming" />
            <el-option label="数学竞赛" value="mathematics" />
            <el-option label="创新创业" value="innovation" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="form.status" style="width: 100%;">
            <el-option label="活跃" value="active" />
            <el-option label="暂停" value="inactive" />
          </el-select>
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="form.description" type="textarea" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="saveCompetition">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'

const searchText = ref('')
const dialogVisible = ref(false)
const isEdit = ref(false)
const competitions = ref([])

const form = reactive({
  id: null,
  name: '',
  type: '',
  status: 'active',
  description: ''
})

const loadCompetitions = () => {
  // 模拟数据
  competitions.value = [
    {
      id: 1,
      name: 'ACM程序设计竞赛',
      type: '编程竞赛',
      status: 'active',
      participants: 45,
      description: '面向全校学生的程序设计竞赛'
    },
    {
      id: 2,
      name: '数学建模竞赛',
      type: '数学竞赛',
      status: 'active',
      participants: 30,
      description: '全国大学生数学建模竞赛校内选拔赛'
    },
    {
      id: 3,
      name: '创新创业大赛',
      type: '创新创业',
      status: 'inactive',
      participants: 25,
      description: '大学生创新创业项目竞赛'
    }
  ]
}

const showCreateDialog = () => {
  isEdit.value = false
  resetForm()
  dialogVisible.value = true
}

const editCompetition = (competition) => {
  isEdit.value = true
  Object.assign(form, competition)
  dialogVisible.value = true
}

const resetForm = () => {
  Object.assign(form, {
    id: null,
    name: '',
    type: '',
    status: 'active',
    description: ''
  })
}

const saveCompetition = () => {
  if (!form.name || !form.type) {
    ElMessage.warning('请填写完整信息')
    return
  }

  if (isEdit.value) {
    // 更新现有竞赛
    const index = competitions.value.findIndex(c => c.id === form.id)
    if (index > -1) {
      competitions.value[index] = { ...form }
    }
    ElMessage.success('竞赛更新成功')
  } else {
    // 创建新竞赛
    const newCompetition = {
      ...form,
      id: Date.now(),
      participants: 0
    }
    competitions.value.push(newCompetition)
    ElMessage.success('竞赛创建成功')
  }

  dialogVisible.value = false
}

const deleteCompetition = async (competition) => {
  try {
    await ElMessageBox.confirm('确认删除此竞赛？', '确认删除', {
      type: 'warning'
    })
    
    const index = competitions.value.findIndex(c => c.id === competition.id)
    if (index > -1) {
      competitions.value.splice(index, 1)
    }
    
    ElMessage.success('竞赛已删除')
  } catch (error) {
    // 用户取消删除
  }
}

onMounted(() => {
  loadCompetitions()
})
</script>

<style scoped>
.competitions-page {
  padding: 20px;
}

.page-header {
  margin-bottom: 20px;
}

.page-header h2 {
  margin: 0 0 8px 0;
  color: #303133;
}

.page-header p {
  margin: 0;
  color: #606266;
}

.content-card {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.actions {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}
</style>