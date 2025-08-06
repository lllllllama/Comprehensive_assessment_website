<template>
  <div class="users-management">
    <div class="page-header">
      <h1>用户管理</h1>
      <p>管理系统中的所有用户账户</p>
    </div>

    <!-- 操作栏 -->
    <div class="actions-bar">
      <el-button type="primary" @click="showCreateDialog">
        <el-icon><Plus /></el-icon>
        添加用户
      </el-button>
      <div class="filters">
        <el-select v-model="filters.role" placeholder="用户角色" clearable style="width: 120px;">
          <el-option label="学生" value="student" />
          <el-option label="教师" value="teacher" />
          <el-option label="管理员" value="admin" />
        </el-select>
        <el-select v-model="filters.status" placeholder="账户状态" clearable style="width: 120px;">
          <el-option label="正常" value="active" />
          <el-option label="禁用" value="disabled" />
          <el-option label="待审核" value="pending" />
        </el-select>
        <el-input
          v-model="filters.search"
          placeholder="搜索用户名或邮箱"
          prefix-icon="el-icon-search"
          clearable
          style="width: 250px;"
        />
        <el-button type="primary" @click="loadUsers">搜索</el-button>
      </div>
    </div>

    <!-- 用户列表 -->
    <div class="users-table">
      <el-table :data="users" v-loading="loading" stripe>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="avatar" label="头像" width="80">
          <template #default="scope">
            <el-avatar :src="scope.row.avatar" :size="40">
              {{ scope.row.username.charAt(0).toUpperCase() }}
            </el-avatar>
          </template>
        </el-table-column>
        <el-table-column prop="username" label="用户名" width="120" />
        <el-table-column prop="email" label="邮箱" min-width="180" />
        <el-table-column prop="realName" label="真实姓名" width="120" />
        <el-table-column prop="role" label="角色" width="100">
          <template #default="scope">
            <el-tag :type="getRoleTagType(scope.row.role)">
              {{ getRoleLabel(scope.row.role) }}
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
        <el-table-column prop="lastLogin" label="最后登录" width="180" />
        <el-table-column prop="createdAt" label="注册时间" width="180" />
        <el-table-column label="操作" width="250" fixed="right">
          <template #default="scope">
            <el-button size="small" @click="viewUser(scope.row)">
              查看详情
            </el-button>
            <el-button size="small" type="primary" @click="editUser(scope.row)">
              编辑
            </el-button>
            <el-button
              size="small"
              :type="scope.row.status === 'active' ? 'warning' : 'success'"
              @click="toggleUserStatus(scope.row)"
            >
              {{ scope.row.status === 'active' ? '禁用' : '启用' }}
            </el-button>
            <el-button
              size="small"
              type="danger"
              @click="deleteUser(scope.row)"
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
          @size-change="loadUsers"
          @current-change="loadUsers"
        />
      </div>
    </div>

    <!-- 创建/编辑用户对话框 -->
    <el-dialog
      v-model="userDialog.visible"
      :title="userDialog.isEdit ? '编辑用户' : '添加用户'"
      width="50%"
      :before-close="closeUserDialog"
    >
      <el-form
        ref="userFormRef"
        :model="userForm"
        :rules="userRules"
        label-width="100px"
      >
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="用户名" prop="username">
              <el-input v-model="userForm.username" placeholder="请输入用户名" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="邮箱" prop="email">
              <el-input v-model="userForm.email" placeholder="请输入邮箱" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="真实姓名" prop="realName">
              <el-input v-model="userForm.realName" placeholder="请输入真实姓名" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="手机号" prop="phone">
              <el-input v-model="userForm.phone" placeholder="请输入手机号" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="用户角色" prop="role">
              <el-select v-model="userForm.role" placeholder="请选择角色">
                <el-option label="学生" value="student" />
                <el-option label="教师" value="teacher" />
                <el-option label="管理员" value="admin" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="账户状态" prop="status">
              <el-select v-model="userForm.status" placeholder="请选择状态">
                <el-option label="正常" value="active" />
                <el-option label="禁用" value="disabled" />
                <el-option label="待审核" value="pending" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <el-form-item v-if="!userDialog.isEdit" label="密码" prop="password">
          <el-input
            v-model="userForm.password"
            type="password"
            placeholder="请输入密码"
            show-password
          />
        </el-form-item>

        <el-form-item label="个人简介">
          <el-input
            v-model="userForm.bio"
            type="textarea"
            :rows="3"
            placeholder="请输入个人简介"
          />
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="closeUserDialog">取消</el-button>
        <el-button type="primary" @click="saveUser">
          {{ userDialog.isEdit ? '更新' : '创建' }}
        </el-button>
      </template>
    </el-dialog>

    <!-- 用户详情对话框 -->
    <el-dialog
      v-model="detailDialog.visible"
      title="用户详情"
      width="60%"
      :before-close="closeDetailDialog"
    >
      <div v-if="detailDialog.user" class="user-detail">
        <el-row :gutter="20">
          <el-col :span="8">
            <div class="user-avatar">
              <el-avatar :src="detailDialog.user.avatar" :size="120">
                {{ detailDialog.user.username.charAt(0).toUpperCase() }}
              </el-avatar>
            </div>
          </el-col>
          <el-col :span="16">
            <el-descriptions :column="2" border>
              <el-descriptions-item label="用户ID">
                {{ detailDialog.user.id }}
              </el-descriptions-item>
              <el-descriptions-item label="用户名">
                {{ detailDialog.user.username }}
              </el-descriptions-item>
              <el-descriptions-item label="邮箱">
                {{ detailDialog.user.email }}
              </el-descriptions-item>
              <el-descriptions-item label="真实姓名">
                {{ detailDialog.user.realName }}
              </el-descriptions-item>
              <el-descriptions-item label="手机号">
                {{ detailDialog.user.phone || '未设置' }}
              </el-descriptions-item>
              <el-descriptions-item label="用户角色">
                <el-tag :type="getRoleTagType(detailDialog.user.role)">
                  {{ getRoleLabel(detailDialog.user.role) }}
                </el-tag>
              </el-descriptions-item>
              <el-descriptions-item label="账户状态">
                <el-tag :type="getStatusTagType(detailDialog.user.status)">
                  {{ getStatusLabel(detailDialog.user.status) }}
                </el-tag>
              </el-descriptions-item>
              <el-descriptions-item label="注册时间">
                {{ detailDialog.user.createdAt }}
              </el-descriptions-item>
              <el-descriptions-item label="最后登录">
                {{ detailDialog.user.lastLogin || '从未登录' }}
              </el-descriptions-item>
              <el-descriptions-item label="登录次数">
                {{ detailDialog.user.loginCount || 0 }}
              </el-descriptions-item>
            </el-descriptions>
          </el-col>
        </el-row>

        <div v-if="detailDialog.user.bio" class="user-bio">
          <h4>个人简介</h4>
          <p>{{ detailDialog.user.bio }}</p>
        </div>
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
const users = ref([])

const filters = reactive({
  role: '',
  status: '',
  search: ''
})

const pagination = reactive({
  page: 1,
  size: 20,
  total: 0
})

const userDialog = reactive({
  visible: false,
  isEdit: false
})

const detailDialog = reactive({
  visible: false,
  user: null
})

const userForm = reactive({
  username: '',
  email: '',
  realName: '',
  phone: '',
  role: 'student',
  status: 'active',
  password: '',
  bio: ''
})

const userRules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ],
  realName: [{ required: true, message: '请输入真实姓名', trigger: 'blur' }],
  role: [{ required: true, message: '请选择用户角色', trigger: 'change' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
}

const userFormRef = ref()

// 方法
const loadUsers = async () => {
  loading.value = true
  try {
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // 模拟数据
    users.value = [
      {
        id: 1,
        username: 'student001',
        email: 'student001@example.com',
        realName: '张三',
        phone: '13800138001',
        role: 'student',
        status: 'active',
        avatar: '',
        lastLogin: '2024-01-15 10:30:00',
        createdAt: '2024-01-01 09:00:00',
        loginCount: 25,
        bio: '计算机科学与技术专业学生，热爱编程'
      },
      {
        id: 2,
        username: 'teacher001',
        email: 'teacher001@example.com',
        realName: '李老师',
        phone: '13800138002',
        role: 'teacher',
        status: 'active',
        avatar: '',
        lastLogin: '2024-01-14 16:20:00',
        createdAt: '2023-12-15 14:30:00',
        loginCount: 120,
        bio: '计算机学院教师，主要研究方向为人工智能'
      }
    ]
    
    pagination.total = 50
  } catch (error) {
    ElMessage.error('加载用户列表失败')
  } finally {
    loading.value = false
  }
}

const showCreateDialog = () => {
  resetUserForm()
  userDialog.isEdit = false
  userDialog.visible = true
}

const editUser = (user) => {
  Object.assign(userForm, user)
  userDialog.isEdit = true
  userDialog.visible = true
}

const closeUserDialog = () => {
  userDialog.visible = false
  resetUserForm()
}

const resetUserForm = () => {
  Object.assign(userForm, {
    username: '',
    email: '',
    realName: '',
    phone: '',
    role: 'student',
    status: 'active',
    password: '',
    bio: ''
  })
  userFormRef.value?.clearValidate()
}

const saveUser = async () => {
  try {
    await userFormRef.value.validate()
    
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 500))
    
    ElMessage.success(userDialog.isEdit ? '用户更新成功' : '用户创建成功')
    closeUserDialog()
    loadUsers()
  } catch (error) {
    if (error !== false) {
      ElMessage.error('保存失败')
    }
  }
}

const viewUser = (user) => {
  detailDialog.user = user
  detailDialog.visible = true
}

const closeDetailDialog = () => {
  detailDialog.visible = false
  detailDialog.user = null
}

const toggleUserStatus = async (user) => {
  try {
    const newStatus = user.status === 'active' ? 'disabled' : 'active'
    const action = newStatus === 'active' ? '启用' : '禁用'
    
    await ElMessageBox.confirm(`确认${action}用户 ${user.username}？`, '确认操作', {
      type: 'warning'
    })
    
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 500))
    
    user.status = newStatus
    ElMessage.success(`用户已${action}`)
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('操作失败')
    }
  }
}

const deleteUser = async (user) => {
  try {
    await ElMessageBox.confirm(`确认删除用户 ${user.username}？删除后无法恢复！`, '确认删除', {
      type: 'error'
    })
    
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const index = users.value.findIndex(u => u.id === user.id)
    if (index > -1) {
      users.value.splice(index, 1)
    }
    
    ElMessage.success('用户已删除')
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败')
    }
  }
}

// 辅助方法
const getRoleLabel = (role) => {
  const labels = {
    student: '学生',
    teacher: '教师',
    admin: '管理员'
  }
  return labels[role] || role
}

const getRoleTagType = (role) => {
  const types = {
    student: 'primary',
    teacher: 'success',
    admin: 'danger'
  }
  return types[role] || ''
}

const getStatusLabel = (status) => {
  const labels = {
    active: '正常',
    disabled: '禁用',
    pending: '待审核'
  }
  return labels[status] || status
}

const getStatusTagType = (status) => {
  const types = {
    active: 'success',
    disabled: 'danger',
    pending: 'warning'
  }
  return types[status] || ''
}

// 生命周期
onMounted(() => {
  loadUsers()
})
</script>

<style scoped>
.users-management {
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

.filters {
  display: flex;
  gap: 10px;
  align-items: center;
}

.users-table {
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

.user-detail {
  max-height: 60vh;
  overflow-y: auto;
}

.user-avatar {
  text-align: center;
  margin-bottom: 20px;
}

.user-bio {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #ebeef5;
}

.user-bio h4 {
  margin: 0 0 10px 0;
  color: #303133;
}

.user-bio p {
  margin: 0;
  color: #606266;
  line-height: 1.6;
}
</style>
