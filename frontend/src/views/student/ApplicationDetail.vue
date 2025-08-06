<template>
  <div class="application-detail">
    <div class="page-header">
      <el-button @click="goBack" type="text" class="back-btn">
        <el-icon><ArrowLeft /></el-icon>
        返回申请列表
      </el-button>
      <h1>申请详情</h1>
    </div>

    <div v-if="loading" class="loading-container">
      <el-skeleton :rows="8" animated />
    </div>

    <div v-else-if="application" class="detail-content">
      <!-- 申请基本信息 -->
      <el-card class="info-card">
        <template #header>
          <div class="card-header">
            <span>申请信息</span>
            <el-tag :type="getStatusTagType(application.status)" size="large">
              {{ getStatusLabel(application.status) }}
            </el-tag>
          </div>
        </template>

        <el-descriptions :column="2" border>
          <el-descriptions-item label="申请ID">
            {{ application.id }}
          </el-descriptions-item>
          <el-descriptions-item label="申请类型">
            <el-tag :type="getTypeTagType(application.type)">
              {{ getTypeLabel(application.type) }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="申请标题" :span="2">
            {{ application.title }}
          </el-descriptions-item>
          <el-descriptions-item label="提交时间">
            {{ application.submitTime }}
          </el-descriptions-item>
          <el-descriptions-item label="最后更新">
            {{ application.updateTime }}
          </el-descriptions-item>
          <el-descriptions-item label="申请内容" :span="2">
            <div class="content-text">
              {{ application.content }}
            </div>
          </el-descriptions-item>
        </el-descriptions>
      </el-card>

      <!-- 附件文件 -->
      <el-card v-if="application.attachments?.length" class="attachments-card">
        <template #header>
          <span>附件文件</span>
        </template>
        
        <div class="attachments-list">
          <div
            v-for="file in application.attachments"
            :key="file.id"
            class="attachment-item"
          >
            <div class="file-info">
              <el-icon class="file-icon"><Document /></el-icon>
              <div class="file-details">
                <div class="file-name">{{ file.name }}</div>
                <div class="file-size">{{ formatFileSize(file.size) }}</div>
              </div>
            </div>
            <div class="file-actions">
              <el-button size="small" type="primary" @click="downloadFile(file)">
                <el-icon><Download /></el-icon>
                下载
              </el-button>
              <el-button size="small" @click="previewFile(file)">
                <el-icon><View /></el-icon>
                预览
              </el-button>
            </div>
          </div>
        </div>
      </el-card>

      <!-- 审核历史 -->
      <el-card class="review-card">
        <template #header>
          <span>审核历史</span>
        </template>

        <el-timeline>
          <el-timeline-item
            v-for="(record, index) in application.reviewHistory"
            :key="index"
            :timestamp="record.time"
            :type="getTimelineType(record.action)"
          >
            <div class="timeline-content">
              <div class="timeline-header">
                <span class="action">{{ getActionLabel(record.action) }}</span>
                <span class="reviewer">{{ record.reviewer }}</span>
              </div>
              <div v-if="record.comment" class="timeline-comment">
                {{ record.comment }}
              </div>
            </div>
          </el-timeline-item>
        </el-timeline>
      </el-card>

      <!-- 操作按钮 -->
      <div class="action-buttons">
        <el-button
          v-if="application.status === 'draft'"
          type="primary"
          @click="submitApplication"
        >
          提交申请
        </el-button>
        <el-button
          v-if="application.status === 'draft'"
          type="success"
          @click="editApplication"
        >
          编辑申请
        </el-button>
        <el-button
          v-if="application.status === 'pending'"
          type="warning"
          @click="withdrawApplication"
        >
          撤回申请
        </el-button>
        <el-button @click="exportApplication">
          导出申请
        </el-button>
      </div>
    </div>

    <div v-else class="error-container">
      <el-result
        icon="warning"
        title="申请不存在"
        sub-title="您访问的申请可能已被删除或不存在"
      >
        <template #extra>
          <el-button type="primary" @click="goBack">返回申请列表</el-button>
        </template>
      </el-result>
    </div>

    <!-- 文件预览对话框 -->
    <el-dialog
      v-model="previewDialog.visible"
      :title="previewDialog.fileName"
      width="80%"
      :before-close="closePreviewDialog"
    >
      <div class="file-preview">
        <div v-if="previewDialog.fileType === 'image'" class="image-preview">
          <img :src="previewDialog.fileUrl" alt="预览图片" />
        </div>
        <div v-else-if="previewDialog.fileType === 'pdf'" class="pdf-preview">
          <iframe :src="previewDialog.fileUrl" width="100%" height="600px"></iframe>
        </div>
        <div v-else class="unsupported-preview">
          <el-result
            icon="info"
            title="无法预览此文件类型"
            sub-title="请下载文件后使用相应软件打开"
          >
            <template #extra>
              <el-button type="primary" @click="downloadFile(previewDialog.file)">
                下载文件
              </el-button>
            </template>
          </el-result>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { ArrowLeft, Document, Download, View } from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()

// 响应式数据
const loading = ref(true)
const application = ref(null)

const previewDialog = reactive({
  visible: false,
  fileName: '',
  fileUrl: '',
  fileType: '',
  file: null
})

// 方法
const loadApplicationDetail = async () => {
  loading.value = true
  try {
    const applicationId = route.params.id
    
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // 模拟数据
    application.value = {
      id: applicationId,
      title: '国家奖学金申请',
      type: 'scholarship',
      status: 'pending',
      content: '我在学习和科研方面表现优秀，GPA达到3.8以上，参与了多项科研项目，发表了2篇学术论文。同时积极参与社会实践活动，担任班级学习委员，获得了多项荣誉证书。希望能够获得国家奖学金的资助，继续在学术道路上努力前行。',
      submitTime: '2024-01-15 10:30:00',
      updateTime: '2024-01-16 14:20:00',
      attachments: [
        {
          id: 1,
          name: '成绩单.pdf',
          size: 1024000,
          type: 'pdf',
          url: '/files/transcript.pdf'
        },
        {
          id: 2,
          name: '获奖证书.jpg',
          size: 512000,
          type: 'image',
          url: '/files/certificate.jpg'
        },
        {
          id: 3,
          name: '学术论文.docx',
          size: 2048000,
          type: 'document',
          url: '/files/paper.docx'
        }
      ],
      reviewHistory: [
        {
          action: 'submit',
          time: '2024-01-15 10:30:00',
          reviewer: '系统',
          comment: '申请已提交，等待审核'
        },
        {
          action: 'review',
          time: '2024-01-16 14:20:00',
          reviewer: '张老师',
          comment: '材料齐全，正在进行初步审核'
        }
      ]
    }
  } catch (error) {
    ElMessage.error('加载申请详情失败')
    application.value = null
  } finally {
    loading.value = false
  }
}

const goBack = () => {
  router.push('/student/applications')
}

const submitApplication = async () => {
  try {
    await ElMessageBox.confirm('确认提交此申请？提交后将无法修改。', '确认提交', {
      type: 'warning'
    })
    
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 500))
    
    application.value.status = 'pending'
    application.value.reviewHistory.push({
      action: 'submit',
      time: new Date().toLocaleString(),
      reviewer: '系统',
      comment: '申请已提交，等待审核'
    })
    
    ElMessage.success('申请提交成功')
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('提交失败')
    }
  }
}

const editApplication = () => {
  router.push(`/student/applications/edit/${application.value.id}`)
}

const withdrawApplication = async () => {
  try {
    await ElMessageBox.confirm('确认撤回此申请？', '确认撤回', {
      type: 'warning'
    })
    
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 500))
    
    application.value.status = 'withdrawn'
    application.value.reviewHistory.push({
      action: 'withdraw',
      time: new Date().toLocaleString(),
      reviewer: '学生本人',
      comment: '申请已撤回'
    })
    
    ElMessage.success('申请已撤回')
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('撤回失败')
    }
  }
}

const exportApplication = () => {
  // 模拟导出功能
  ElMessage.info('正在导出申请文档...')
}

const downloadFile = (file) => {
  // 模拟文件下载
  ElMessage.info(`正在下载文件: ${file.name}`)
}

const previewFile = (file) => {
  previewDialog.file = file
  previewDialog.fileName = file.name
  previewDialog.fileUrl = file.url
  
  // 根据文件类型设置预览类型
  if (file.type === 'image' || file.name.match(/\.(jpg|jpeg|png|gif)$/i)) {
    previewDialog.fileType = 'image'
  } else if (file.type === 'pdf' || file.name.match(/\.pdf$/i)) {
    previewDialog.fileType = 'pdf'
  } else {
    previewDialog.fileType = 'unsupported'
  }
  
  previewDialog.visible = true
}

const closePreviewDialog = () => {
  previewDialog.visible = false
  previewDialog.fileName = ''
  previewDialog.fileUrl = ''
  previewDialog.fileType = ''
  previewDialog.file = null
}

const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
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
    draft: '草稿',
    pending: '待审核',
    approved: '已通过',
    rejected: '已拒绝',
    withdrawn: '已撤回'
  }
  return labels[status] || status
}

const getStatusTagType = (status) => {
  const types = {
    draft: 'info',
    pending: 'warning',
    approved: 'success',
    rejected: 'danger',
    withdrawn: 'info'
  }
  return types[status] || ''
}

const getActionLabel = (action) => {
  const labels = {
    submit: '提交申请',
    review: '审核中',
    approve: '审核通过',
    reject: '审核拒绝',
    withdraw: '撤回申请'
  }
  return labels[action] || action
}

const getTimelineType = (action) => {
  const types = {
    submit: 'primary',
    review: 'warning',
    approve: 'success',
    reject: 'danger',
    withdraw: 'info'
  }
  return types[action] || 'primary'
}

// 生命周期
onMounted(() => {
  loadApplicationDetail()
})
</script>

<style scoped>
.application-detail {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.page-header {
  margin-bottom: 20px;
}

.back-btn {
  margin-bottom: 10px;
  padding: 0;
  font-size: 14px;
}

.page-header h1 {
  margin: 0;
  color: #303133;
}

.loading-container {
  padding: 40px;
}

.detail-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.info-card,
.attachments-card,
.review-card {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.content-text {
  max-height: 200px;
  overflow-y: auto;
  padding: 12px;
  background: #f5f7fa;
  border-radius: 4px;
  white-space: pre-wrap;
  line-height: 1.6;
}

.attachments-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.attachment-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  border: 1px solid #ebeef5;
  border-radius: 8px;
  background: #fafafa;
}

.file-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.file-icon {
  font-size: 24px;
  color: #409eff;
}

.file-details {
  display: flex;
  flex-direction: column;
}

.file-name {
  font-weight: 500;
  color: #303133;
  margin-bottom: 4px;
}

.file-size {
  font-size: 12px;
  color: #909399;
}

.file-actions {
  display: flex;
  gap: 8px;
}

.timeline-content {
  padding-left: 10px;
}

.timeline-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 5px;
}

.action {
  font-weight: 500;
  color: #303133;
}

.reviewer {
  font-size: 12px;
  color: #909399;
}

.timeline-comment {
  color: #606266;
  font-size: 14px;
  line-height: 1.5;
}

.action-buttons {
  display: flex;
  justify-content: center;
  gap: 16px;
  padding: 20px 0;
}

.error-container {
  padding: 40px;
  text-align: center;
}

.file-preview {
  text-align: center;
}

.image-preview img {
  max-width: 100%;
  max-height: 600px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.pdf-preview iframe {
  border: none;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.unsupported-preview {
  padding: 40px;
}

@media (max-width: 768px) {
  .application-detail {
    padding: 10px;
  }
  
  .attachment-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
  
  .file-actions {
    width: 100%;
    justify-content: flex-end;
  }
  
  .action-buttons {
    flex-direction: column;
    align-items: center;
  }
}
</style>