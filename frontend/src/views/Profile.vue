<template>
  <div class="page-container">
    <div class="content-wrapper">
      <!-- 页面头部 -->
      <div class="page-header">
        <div class="header-left">
          <h2>个人资料</h2>
          <p>管理您的个人信息和账户设置</p>
        </div>
      </div>

      <el-row :gutter="20">
        <!-- 左侧个人信息 -->
        <el-col :xs="24" :md="8">
          <el-card class="profile-card">
            <div class="profile-avatar">
              <el-avatar :size="100" :src="avatarUrl">
                {{ userStore.user?.realName?.charAt(0) }}
              </el-avatar>
              <el-button type="text" @click="changeAvatar" class="change-avatar-btn">
                更换头像
              </el-button>
            </div>
            
            <div class="profile-info">
              <h3>{{ userStore.user?.realName }}</h3>
              <p class="user-role">{{ getRoleText(userStore.user?.role) }}</p>
              <p class="user-id">学号：{{ userStore.user?.studentId }}</p>
              <p class="join-date">注册时间：{{ formatDate(userStore.user?.createTime) }}</p>
            </div>

            <div class="profile-stats" v-if="userStore.isStudent">
              <div class="stat-item">
                <div class="stat-value">{{ userStats.totalApplications }}</div>
                <div class="stat-label">总申请数</div>
              </div>
              <div class="stat-item">
                <div class="stat-value">{{ userStats.approvedApplications }}</div>
                <div class="stat-label">已通过</div>
              </div>
              <div class="stat-item">
                <div class="stat-value">{{ userStats.totalScore }}</div>
                <div class="stat-label">总积分</div>
              </div>
            </div>
          </el-card>
        </el-col>

        <!-- 右侧设置表单 -->
        <el-col :xs="24" :md="16">
          <el-card class="settings-card">
            <template #header>
              <div class="card-header">
                <h3>基本信息</h3>
              </div>
            </template>

            <el-form
              ref="profileFormRef"
              :model="profileForm"
              :rules="profileRules"
              label-width="100px"
              class="profile-form"
            >
              <el-form-item label="真实姓名" prop="realName">
                <el-input v-model="profileForm.realName" placeholder="请输入真实姓名" />
              </el-form-item>

              <el-form-item label="邮箱地址" prop="email">
                <el-input v-model="profileForm.email" placeholder="请输入邮箱地址" />
              </el-form-item>

              <el-form-item label="学号" prop="studentId" v-if="userStore.isStudent">
                <el-input v-model="profileForm.studentId" placeholder="请输入学号" />
              </el-form-item>

              <el-form-item label="学院" prop="college" v-if="userStore.isStudent">
                <el-select v-model="profileForm.college" placeholder="请选择学院" style="width: 100%">
                  <el-option label="计算机学院" value="CS" />
                  <el-option label="数学学院" value="MATH" />
                  <el-option label="物理学院" value="PHYSICS" />
                  <el-option label="化学学院" value="CHEMISTRY" />
                </el-select>
              </el-form-item>

              <el-form-item label="年级" prop="grade" v-if="userStore.isStudent">
                <el-select v-model="profileForm.grade" placeholder="请选择年级" style="width: 100%">
                  <el-option label="2021级" value="2021" />
                  <el-option label="2022级" value="2022" />
                  <el-option label="2023级" value="2023" />
                  <el-option label="2024级" value="2024" />
                </el-select>
              </el-form-item>

              <el-form-item label="手机号码" prop="phone">
                <el-input v-model="profileForm.phone" placeholder="请输入手机号码" />
              </el-form-item>

              <el-form-item>
                <el-button type="primary" :loading="loading" @click="updateProfile">
                  保存修改
                </el-button>
                <el-button @click="resetForm">重置</el-button>
              </el-form-item>
            </el-form>
          </el-card>

          <!-- 密码修改 -->
          <el-card class="password-card">
            <template #header>
              <div class="card-header">
                <h3>修改密码</h3>
              </div>
            </template>

            <el-form
              ref="passwordFormRef"
              :model="passwordForm"
              :rules="passwordRules"
              label-width="100px"
              class="password-form"
            >
              <el-form-item label="当前密码" prop="currentPassword">
                <el-input
                  v-model="passwordForm.currentPassword"
                  type="password"
                  placeholder="请输入当前密码"
                  show-password
                />
              </el-form-item>

              <el-form-item label="新密码" prop="newPassword">
                <el-input
                  v-model="passwordForm.newPassword"
                  type="password"
                  placeholder="请输入新密码"
                  show-password
                />
              </el-form-item>

              <el-form-item label="确认密码" prop="confirmPassword">
                <el-input
                  v-model="passwordForm.confirmPassword"
                  type="password"
                  placeholder="请确认新密码"
                  show-password
                />
              </el-form-item>

              <el-form-item>
                <el-button type="primary" :loading="passwordLoading" @click="changePassword">
                  修改密码
                </el-button>
                <el-button @click="resetPasswordForm">重置</el-button>
              </el-form-item>
            </el-form>
          </el-card>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'
import dayjs from 'dayjs'

const userStore = useUserStore()
const profileFormRef = ref()
const passwordFormRef = ref()
const loading = ref(false)
const passwordLoading = ref(false)
const avatarUrl = ref('')

const userStats = reactive({
  totalApplications: 0,
  approvedApplications: 0,
  totalScore: 0
})

const profileForm = reactive({
  realName: '',
  email: '',
  studentId: '',
  college: '',
  grade: '',
  phone: ''
})

const passwordForm = reactive({
  currentPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const validateConfirmPassword = (rule, value, callback) => {
  if (value !== passwordForm.newPassword) {
    callback(new Error('两次输入的密码不一致'))
  } else {
    callback()
  }
}

const profileRules = {
  realName: [
    { required: true, message: '请输入真实姓名', trigger: 'blur' },
    { min: 2, max: 10, message: '姓名长度在 2 到 10 个字符', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ],
  studentId: [
    { required: true, message: '请输入学号', trigger: 'blur' },
    { pattern: /^\d{8,12}$/, message: '学号应为8-12位数字', trigger: 'blur' }
  ],
  phone: [
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号码', trigger: 'blur' }
  ]
}

const passwordRules = {
  currentPassword: [
    { required: true, message: '请输入当前密码', trigger: 'blur' }
  ],
  newPassword: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度在 6 到 20 个字符', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认密码', trigger: 'blur' },
    { validator: validateConfirmPassword, trigger: 'blur' }
  ]
}

// 获取角色文本
const getRoleText = (role) => {
  const texts = {
    STUDENT: '学生',
    TEACHER: '教师',
    ADMIN: '管理员'
  }
  return texts[role] || role
}

// 格式化日期
const formatDate = (date) => {
  return date ? dayjs(date).format('YYYY-MM-DD') : '-'
}

// 更换头像
const changeAvatar = () => {
  ElMessage.info('头像上传功能开发中...')
}

// 加载用户统计
const loadUserStats = async () => {
  if (!userStore.isStudent) return
  
  try {
    // 模拟数据
    userStats.totalApplications = 8
    userStats.approvedApplications = 6
    userStats.totalScore = 285
  } catch (error) {
    console.error('加载用户统计失败:', error)
  }
}

// 初始化表单数据
const initFormData = () => {
  const user = userStore.user
  if (user) {
    profileForm.realName = user.realName || ''
    profileForm.email = user.email || ''
    profileForm.studentId = user.studentId || ''
    profileForm.college = user.college || ''
    profileForm.grade = user.grade || ''
    profileForm.phone = user.phone || ''
  }
}

// 更新个人资料
const updateProfile = async () => {
  if (!profileFormRef.value) return
  
  try {
    await profileFormRef.value.validate()
    loading.value = true
    
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    ElMessage.success('个人资料更新成功')
    
    // 更新用户store中的信息
    // await userStore.fetchUserInfo()
  } catch (error) {
    if (error !== false) {
      ElMessage.error('更新失败，请重试')
    }
  } finally {
    loading.value = false
  }
}

// 重置表单
const resetForm = () => {
  initFormData()
}

// 修改密码
const changePassword = async () => {
  if (!passwordFormRef.value) return
  
  try {
    await passwordFormRef.value.validate()
    passwordLoading.value = true
    
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    ElMessage.success('密码修改成功')
    resetPasswordForm()
  } catch (error) {
    if (error !== false) {
      ElMessage.error('密码修改失败，请重试')
    }
  } finally {
    passwordLoading.value = false
  }
}

// 重置密码表单
const resetPasswordForm = () => {
  passwordForm.currentPassword = ''
  passwordForm.newPassword = ''
  passwordForm.confirmPassword = ''
  passwordFormRef.value?.clearValidate()
}

onMounted(() => {
  initFormData()
  loadUserStats()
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

.profile-card {
  text-align: center;
  margin-bottom: 20px;
  
  .profile-avatar {
    margin-bottom: 20px;
    
    .change-avatar-btn {
      display: block;
      margin: 10px auto 0;
      font-size: 12px;
    }
  }
  
  .profile-info {
    margin-bottom: 20px;
    
    h3 {
      margin: 0 0 8px 0;
      color: var(--el-text-color-primary);
      font-size: 20px;
      font-weight: 600;
    }
    
    .user-role {
      color: var(--el-color-primary);
      font-weight: 600;
      margin-bottom: 8px;
    }
    
    .user-id, .join-date {
      color: var(--el-text-color-regular);
      font-size: 14px;
      margin-bottom: 4px;
    }
  }
  
  .profile-stats {
    display: flex;
    justify-content: space-around;
    padding-top: 20px;
    border-top: 1px solid var(--el-border-color-lighter);
    
    .stat-item {
      text-align: center;
      
      .stat-value {
        font-size: 20px;
        font-weight: 600;
        color: var(--el-color-primary);
        margin-bottom: 4px;
      }
      
      .stat-label {
        font-size: 12px;
        color: var(--el-text-color-regular);
      }
    }
  }
}

.settings-card {
  margin-bottom: 20px;
}

.password-card {
  .card-header {
    h3 {
      margin: 0;
      color: var(--el-text-color-primary);
      font-size: 16px;
      font-weight: 600;
    }
  }
}

@media (max-width: 768px) {
  .profile-stats {
    .stat-item {
      .stat-value {
        font-size: 18px;
      }
    }
  }
}
</style>