<template>
  <div class="page-container">
    <div class="content-wrapper">
      <!-- 页面头部 -->
      <div class="page-header">
        <div class="header-left">
          <el-button @click="$router.back()" circle>
            <el-icon><ArrowLeft /></el-icon>
          </el-button>
          <div class="header-info">
            <h2>{{ isEdit ? '编辑申请' : '新建申请' }}</h2>
            <p>填写竞赛申请信息</p>
          </div>
        </div>
      </div>

      <!-- 申请表单 -->
      <el-card class="form-card">
        <el-form
          ref="applicationFormRef"
          :model="applicationForm"
          :rules="applicationRules"
          label-width="120px"
          class="application-form"
        >
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="竞赛名称" prop="competitionId">
                <el-select
                  v-model="applicationForm.competitionId"
                  placeholder="请选择竞赛"
                  style="width: 100%"
                  @change="handleCompetitionChange"
                >
                  <el-option
                    v-for="competition in competitions"
                    :key="competition.id"
                    :label="competition.name"
                    :value="competition.id"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            
            <el-col :span="12">
              <el-form-item label="竞赛级别" prop="competitionLevel">
                <el-input
                  v-model="applicationForm.competitionLevel"
                  placeholder="自动填充"
                  readonly
                />
              </el-form-item>
            </el-col>
          </el-row>

          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="获奖情况" prop="award">
                <el-select
                  v-model="applicationForm.award"
                  placeholder="请选择获奖情况"
                  style="width: 100%"
                >
                  <el-option label="一等奖" value="一等奖" />
                  <el-option label="二等奖" value="二等奖" />
                  <el-option label="三等奖" value="三等奖" />
                  <el-option label="优秀奖" value="优秀奖" />
                  <el-option label="参与奖" value="参与奖" />
                </el-select>
              </el-form-item>
            </el-col>
            
            <el-col :span="12">
              <el-form-item label="参赛时间" prop="competitionDate">
                <el-date-picker
                  v-model="applicationForm.competitionDate"
                  type="date"
                  placeholder="请选择参赛时间"
                  style="width: 100%"
                />
              </el-form-item>
            </el-col>
          </el-row>

          <el-form-item label="团队成员" prop="teamMembers">
            <el-input
              v-model="applicationForm.teamMembers"
              type="textarea"
              :rows="3"
              placeholder="请输入团队成员信息（如果是个人参赛可不填）"
            />
          </el-form-item>

          <el-form-item label="申请描述" prop="description">
            <el-input
              v-model="applicationForm.description"
              type="textarea"
              :rows="4"
              placeholder="请详细描述您的参赛经历和成果"
            />
          </el-form-item>

          <!-- 文件上传 -->
          <el-form-item label="证明材料" prop="files">
            <div class="upload-section">
              <el-upload
                ref="uploadRef"
                :file-list="fileList"
                :on-change="handleFileChange"
                :on-remove="handleFileRemove"
                :before-upload="beforeUpload"
                :auto-upload="false"
                multiple
                drag
              >
                <el-icon class="el-icon--upload"><upload-filled /></el-icon>
                <div class="el-upload__text">
                  将文件拖到此处，或<em>点击上传</em>
                </div>
                <template #tip>
                  <div class="el-upload__tip">
                    支持 jpg/png/pdf 格式，单个文件不超过 10MB
                  </div>
                </template>
              </el-upload>
            </div>
          </el-form-item>

          <!-- 操作按钮 -->
          <el-form-item>
            <div class="form-actions">
              <el-button @click="$router.back()">取消</el-button>
              <el-button type="primary" :loading="loading" @click="handleSubmit">
                {{ isEdit ? '更新申请' : '提交申请' }}
              </el-button>
            </div>
          </el-form-item>
        </el-form>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { ArrowLeft, UploadFilled } from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()
const applicationFormRef = ref()
const uploadRef = ref()
const loading = ref(false)
const competitions = ref([])
const fileList = ref([])

const isEdit = computed(() => !!route.query.id)

const applicationForm = reactive({
  competitionId: '',
  competitionLevel: '',
  award: '',
  competitionDate: '',
  teamMembers: '',
  description: '',
  files: []
})

const applicationRules = {
  competitionId: [
    { required: true, message: '请选择竞赛', trigger: 'change' }
  ],
  award: [
    { required: true, message: '请选择获奖情况', trigger: 'change' }
  ],
  competitionDate: [
    { required: true, message: '请选择参赛时间', trigger: 'change' }
  ],
  description: [
    { required: true, message: '请输入申请描述', trigger: 'blur' },
    { min: 10, message: '描述至少10个字符', trigger: 'blur' }
  ]
}

// 加载竞赛列表
const loadCompetitions = async () => {
  try {
    // 模拟数据
    competitions.value = [
      {
        id: 1,
        name: '全国大学生数学建模竞赛',
        level: '国家级',
        type: 'ACADEMIC'
      },
      {
        id: 2,
        name: 'ACM程序设计竞赛',
        level: '省级',
        type: 'ACADEMIC'
      },
      {
        id: 3,
        name: '创新创业大赛',
        level: '校级',
        type: 'INNOVATION'
      }
    ]
  } catch (error) {
    ElMessage.error('加载竞赛列表失败')
  }
}

// 竞赛选择变化
const handleCompetitionChange = (competitionId) => {
  const competition = competitions.value.find(c => c.id === competitionId)
  if (competition) {
    applicationForm.competitionLevel = competition.level
  }
}

// 文件变化处理
const handleFileChange = (file, fileList) => {
  applicationForm.files = fileList
}

// 文件移除处理
const handleFileRemove = (file, fileList) => {
  applicationForm.files = fileList
}

// 文件上传前检查
const beforeUpload = (file) => {
  const isValidType = ['image/jpeg', 'image/png', 'application/pdf'].includes(file.type)
  const isValidSize = file.size / 1024 / 1024 < 10

  if (!isValidType) {
    ElMessage.error('只能上传 JPG/PNG/PDF 格式的文件!')
    return false
  }
  if (!isValidSize) {
    ElMessage.error('文件大小不能超过 10MB!')
    return false
  }
  return true
}

// 提交申请
const handleSubmit = async () => {
  if (!applicationFormRef.value) return
  
  try {
    await applicationFormRef.value.validate()
    loading.value = true
    
    const formData = new FormData()
    
    // 添加表单数据
    Object.keys(applicationForm).forEach(key => {
      if (key !== 'files' && applicationForm[key]) {
        formData.append(key, applicationForm[key])
      }
    })
    
    // 添加文件
    applicationForm.files.forEach(file => {
      if (file.raw) {
        formData.append('files', file.raw)
      }
    })
    
    if (isEdit.value) {
      ElMessage.success('申请更新成功')
    } else {
      ElMessage.success('申请提交成功')
    }
    
    router.push('/applications')
  } catch (error) {
    ElMessage.error('操作失败，请重试')
  } finally {
    loading.value = false
  }
}

// 加载申请详情（编辑模式）
const loadApplicationDetail = async () => {
  if (!isEdit.value) return
  
  try {
    // 模拟数据
    const data = {
      competitionId: 1,
      competitionLevel: '国家级',
      award: '二等奖',
      competitionDate: '2024-01-15',
      teamMembers: '张三、李四',
      description: '这是一个测试申请的描述信息...'
    }
    
    Object.assign(applicationForm, data)
  } catch (error) {
    ElMessage.error('加载申请详情失败')
  }
}

onMounted(() => {
  loadCompetitions()
  loadApplicationDetail()
})
</script>

<style lang="scss" scoped>
.page-header {
  margin-bottom: 20px;
  
  .header-left {
    display: flex;
    align-items: center;
    gap: 15px;
    
    .header-info {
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
}

.form-card {
  .application-form {
    .upload-section {
      width: 100%;
      
      .el-upload {
        width: 100%;
      }
    }
    
    .form-actions {
      display: flex;
      justify-content: center;
      gap: 15px;
      margin-top: 20px;
    }
  }
}

@media (max-width: 768px) {
  .page-header {
    .header-left {
      flex-direction: column;
      align-items: flex-start;
      gap: 10px;
    }
  }
  
  .application-form {
    :deep(.el-col) {
      margin-bottom: 0;
    }
  }
}
</style>