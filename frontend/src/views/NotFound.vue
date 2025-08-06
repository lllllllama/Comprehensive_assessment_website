<template>
  <div class="not-found-container">
    <div class="not-found-content">
      <div class="error-illustration">
        <div class="error-code">404</div>
        <div class="error-icon">
          <el-icon size="80" color="#909399">
            <Warning />
          </el-icon>
        </div>
      </div>
      
      <div class="error-info">
        <h2>页面未找到</h2>
        <p>抱歉，您访问的页面不存在或已被移除。</p>
        
        <div class="error-actions">
          <el-button type="primary" @click="goHome">
            <el-icon><House /></el-icon>
            返回首页
          </el-button>
          <el-button @click="goBack">
            <el-icon><ArrowLeft /></el-icon>
            返回上页
          </el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { Warning, House, ArrowLeft } from '@element-plus/icons-vue'

const router = useRouter()

const goHome = () => {
  router.push('/dashboard')
}

const goBack = () => {
  router.back()
}
</script>

<style lang="scss" scoped>
.not-found-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding: 20px;
}

.not-found-content {
  text-align: center;
  max-width: 500px;
}

.error-illustration {
  margin-bottom: 40px;
  
  .error-code {
    font-size: 120px;
    font-weight: 700;
    color: #ddd;
    line-height: 1;
    margin-bottom: 20px;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
  }
  
  .error-icon {
    margin-bottom: 20px;
  }
}

.error-info {
  h2 {
    margin: 0 0 15px 0;
    color: var(--el-text-color-primary);
    font-size: 28px;
    font-weight: 600;
  }
  
  p {
    margin: 0 0 30px 0;
    color: var(--el-text-color-regular);
    font-size: 16px;
    line-height: 1.6;
  }
}

.error-actions {
  display: flex;
  justify-content: center;
  gap: 15px;
  
  .el-button {
    padding: 12px 24px;
    font-size: 16px;
  }
}

@media (max-width: 480px) {
  .error-illustration {
    .error-code {
      font-size: 80px;
    }
  }
  
  .error-info {
    h2 {
      font-size: 24px;
    }
    
    p {
      font-size: 14px;
    }
  }
  
  .error-actions {
    flex-direction: column;
    
    .el-button {
      width: 100%;
    }
  }
}
</style>