<template>
  <div class="settings-management">
    <div class="page-header">
      <h1>系统设置</h1>
      <p>管理系统的各项配置和参数</p>
    </div>

    <el-tabs v-model="activeTab" type="card">
      <!-- 基本设置 -->
      <el-tab-pane label="基本设置" name="basic">
        <div class="settings-section">
          <el-form
            ref="basicFormRef"
            :model="basicSettings"
            :rules="basicRules"
            label-width="150px"
          >
            <el-card header="系统信息">
              <el-form-item label="系统名称" prop="systemName">
                <el-input v-model="basicSettings.systemName" placeholder="请输入系统名称" />
              </el-form-item>
              <el-form-item label="系统版本" prop="systemVersion">
                <el-input v-model="basicSettings.systemVersion" placeholder="请输入系统版本" />
              </el-form-item>
              <el-form-item label="系统描述" prop="systemDescription">
                <el-input
                  v-model="basicSettings.systemDescription"
                  type="textarea"
                  :rows="3"
                  placeholder="请输入系统描述"
                />
              </el-form-item>
              <el-form-item label="联系邮箱" prop="contactEmail">
                <el-input v-model="basicSettings.contactEmail" placeholder="请输入联系邮箱" />
              </el-form-item>
              <el-form-item label="联系电话" prop="contactPhone">
                <el-input v-model="basicSettings.contactPhone" placeholder="请输入联系电话" />
              </el-form-item>
            </el-card>

            <div class="form-actions">
              <el-button type="primary" @click="saveBasicSettings">保存基本设置</el-button>
              <el-button @click="resetBasicSettings">重置</el-button>
            </div>
          </el-form>
        </div>
      </el-tab-pane>

      <!-- 用户设置 -->
      <el-tab-pane label="用户设置" name="user">
        <div class="settings-section">
          <el-form
            ref="userFormRef"
            :model="userSettings"
            :rules="userRules"
            label-width="150px"
          >
            <el-card header="注册设置">
              <el-form-item label="允许用户注册">
                <el-switch v-model="userSettings.allowRegistration" />
              </el-form-item>
              <el-form-item label="注册需要审核">
                <el-switch v-model="userSettings.registrationNeedsApproval" />
              </el-form-item>
              <el-form-item label="默认用户角色" prop="defaultUserRole">
                <el-select v-model="userSettings.defaultUserRole" placeholder="请选择默认角色">
                  <el-option label="学生" value="student" />
                  <el-option label="教师" value="teacher" />
                </el-select>
              </el-form-item>
            </el-card>

            <el-card header="密码策略" style="margin-top: 20px;">
              <el-form-item label="最小密码长度" prop="minPasswordLength">
                <el-input-number
                  v-model="userSettings.minPasswordLength"
                  :min="6"
                  :max="20"
                />
              </el-form-item>
              <el-form-item label="密码过期天数" prop="passwordExpiryDays">
                <el-input-number
                  v-model="userSettings.passwordExpiryDays"
                  :min="0"
                  :max="365"
                />
                <span class="form-tip">设置为0表示密码永不过期</span>
              </el-form-item>
            </el-card>

            <div class="form-actions">
              <el-button type="primary" @click="saveUserSettings">保存用户设置</el-button>
              <el-button @click="resetUserSettings">重置</el-button>
            </div>
          </el-form>
        </div>
      </el-tab-pane>

      <!-- 系统监控 -->
      <el-tab-pane label="系统监控" name="monitor">
        <div class="settings-section">
          <el-row :gutter="20">
            <el-col :span="12">
              <el-card header="系统状态">
                <div class="status-item">
                  <span class="status-label">系统运行时间:</span>
                  <span class="status-value">{{ systemStatus.uptime }}</span>
                </div>
                <div class="status-item">
                  <span class="status-label">CPU使用率:</span>
                  <el-progress :percentage="systemStatus.cpuUsage" />
                </div>
                <div class="status-item">
                  <span class="status-label">内存使用率:</span>
                  <el-progress :percentage="systemStatus.memoryUsage" />
                </div>
              </el-card>
            </el-col>
            <el-col :span="12">
              <el-card header="用户统计">
                <div class="stat-item">
                  <div class="stat-number">{{ userStats.totalUsers }}</div>
                  <div class="stat-label">总用户数</div>
                </div>
                <div class="stat-item">
                  <div class="stat-number">{{ userStats.activeUsers }}</div>
                  <div class="stat-label">活跃用户</div>
                </div>
              </el-card>
            </el-col>
          </el-row>

          <div class="form-actions">
            <el-button type="primary" @click="refreshSystemStatus">刷新状态</el-button>
          </div>
        </div>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'

// 响应式数据
const activeTab = ref('basic')

// 基本设置
const basicSettings = reactive({
  systemName: '学生综合评价系统',
  systemVersion: '1.0.0',
  systemDescription: '面向高校学生的综合评价管理平台',
  contactEmail: 'admin@example.com',
  contactPhone: '400-123-4567'
})

const basicRules = {
  systemName: [{ required: true, message: '请输入系统名称', trigger: 'blur' }],
  systemVersion: [{ required: true, message: '请输入系统版本', trigger: 'blur' }],
  contactEmail: [
    { required: true, message: '请输入联系邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ]
}

// 用户设置
const userSettings = reactive({
  allowRegistration: true,
  registrationNeedsApproval: false,
  defaultUserRole: 'student',
  minPasswordLength: 8,
  passwordExpiryDays: 90
})

const userRules = {
  defaultUserRole: [{ required: true, message: '请选择默认用户角色', trigger: 'change' }],
  minPasswordLength: [{ required: true, message: '请设置最小密码长度', trigger: 'blur' }]
}

// 系统状态
const systemStatus = reactive({
  uptime: '7天 12小时 30分钟',
  cpuUsage: 45,
  memoryUsage: 68
})

const userStats = reactive({
  totalUsers: 1250,
  activeUsers: 890
})

const basicFormRef = ref()
const userFormRef = ref()

// 方法
const saveBasicSettings = async () => {
  try {
    await basicFormRef.value.validate()
    await new Promise(resolve => setTimeout(resolve, 500))
    ElMessage.success('基本设置保存成功')
  } catch (error) {
    if (error !== false) {
      ElMessage.error('保存失败')
    }
  }
}

const resetBasicSettings = () => {
  basicFormRef.value?.resetFields()
}

const saveUserSettings = async () => {
  try {
    await userFormRef.value.validate()
    await new Promise(resolve => setTimeout(resolve, 500))
    ElMessage.success('用户设置保存成功')
  } catch (error) {
    if (error !== false) {
      ElMessage.error('保存失败')
    }
  }
}

const resetUserSettings = () => {
  userFormRef.value?.resetFields()
}

const refreshSystemStatus = async () => {
  try {
    await new Promise(resolve => setTimeout(resolve, 1000))
    ElMessage.success('系统状态已刷新')
  } catch (error) {
    ElMessage.error('刷新失败')
  }
}

// 生命周期
onMounted(() => {
  // 初始化数据
})
</script>

<style scoped>
.settings-management {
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

.settings-section {
  padding: 20px 0;
}

.form-actions {
  margin-top: 30px;
  text-align: center;
}

.form-tip {
  margin-left: 10px;
  color: #909399;
  font-size: 12px;
}

.status-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.status-label {
  font-weight: 500;
  color: #606266;
}

.status-value {
  color: #303133;
}

.stat-item {
  text-align: center;
  margin-bottom: 20px;
}

.stat-number {
  font-size: 32px;
  font-weight: bold;
  color: #409eff;
  margin-bottom: 5px;
}

.stat-label {
  color: #606266;
  font-size: 14px;
}
</style>