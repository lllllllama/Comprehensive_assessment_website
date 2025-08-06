<template>
  <div class="sci-fi-login-container">
    <!-- 动态背景效果 -->
    <div class="background-effects">
      <div class="circuit-lines"></div>
      <div class="floating-particles">
        <div v-for="i in 20" :key="i" class="particle" :style="getParticleStyle(i)"></div>
      </div>
    </div>
    
    <!-- 主登录界面 -->
    <div class="login-terminal">
      <!-- 终端头部 -->
      <div class="terminal-header">
        <div class="terminal-controls">
          <span class="control-dot red"></span>
          <span class="control-dot yellow"></span>
          <span class="control-dot green"></span>
        </div>
        <div class="terminal-title">SYSTEM ACCESS TERMINAL</div>
      </div>
      
      <!-- 系统信息显示 -->
      <div class="system-info">
        <div class="info-line">
          <span class="prompt">></span>
          <span class="text">学生综合评价系统 v2.0.1</span>
        </div>
        <div class="info-line">
          <span class="prompt">></span>
          <span class="text">正在初始化安全连接...</span>
        </div>
        <div class="info-line">
          <span class="prompt">></span>
          <span class="text typing-effect">请输入您的访问凭证</span>
        </div>
      </div>
      
      <!-- 登录表单 -->
      <div class="login-form-container">
        <el-form
          ref="loginFormRef"
          :model="loginForm"
          :rules="loginRules"
          class="sci-fi-login-form"
          @submit.prevent="handleLogin"
        >
          <div class="form-group">
            <label class="form-label">
              <i class="icon-user"></i>
              用户标识符
            </label>
            <el-form-item prop="username">
              <div class="input-wrapper">
                <el-input
                  v-model="loginForm.username"
                  placeholder="输入用户名或邮箱"
                  size="large"
                  class="sci-fi-input"
                  clearable
                />
                <div class="input-glow"></div>
              </div>
            </el-form-item>
          </div>
          
          <div class="form-group">
            <label class="form-label">
              <i class="icon-lock"></i>
              访问密钥
            </label>
            <el-form-item prop="password">
              <div class="input-wrapper">
                <el-input
                  v-model="loginForm.password"
                  type="password"
                  placeholder="输入访问密钥"
                  size="large"
                  class="sci-fi-input"
                  show-password
                  clearable
                  @keyup.enter="handleLogin"
                />
                <div class="input-glow"></div>
              </div>
            </el-form-item>
          </div>
          
          <div class="form-options">
            <el-checkbox v-model="loginForm.rememberMe" class="sci-fi-checkbox">
              保持连接状态
            </el-checkbox>
            <el-link class="forgot-link" @click="$router.push('/forgot-password')">
              重置访问权限
            </el-link>
          </div>
          
          <div class="login-actions">
            <el-button
              type="primary"
              size="large"
              :loading="loading"
              class="access-button"
              @click="handleLogin"
            >
              <span v-if="!loading">启动系统访问</span>
              <span v-else>正在验证身份...</span>
            </el-button>
          </div>
          
          <div class="register-section">
            <div class="divider">
              <span>或</span>
            </div>
            <div class="register-text">
              需要新的访问权限？
              <el-link class="register-link" @click="$router.push('/register')">
                申请系统账户
              </el-link>
            </div>
          </div>
        </el-form>
      </div>
      
      <!-- 状态指示器 -->
      <div class="status-indicators">
        <div class="indicator" :class="{ active: connectionStatus }">
          <div class="indicator-dot"></div>
          <span>安全连接</span>
        </div>
        <div class="indicator" :class="{ active: systemStatus }">
          <div class="indicator-dot"></div>
          <span>系统在线</span>
        </div>
        <div class="indicator" :class="{ active: authStatus }">
          <div class="indicator-dot"></div>
          <span>身份验证</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { ElMessage } from 'element-plus'

const router = useRouter()
const userStore = useUserStore()

const loginFormRef = ref()
const loading = ref(false)
const connectionStatus = ref(true)
const systemStatus = ref(true)
const authStatus = ref(false)

const loginForm = reactive({
  username: '',
  password: '',
  rememberMe: false
})

const loginRules = {
  username: [
    { required: true, message: '请输入用户标识符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入访问密钥', trigger: 'blur' },
    { min: 6, message: '访问密钥长度至少6个字符', trigger: 'blur' }
  ]
}

// 生成粒子样式
const getParticleStyle = (index) => {
  const size = Math.random() * 2 + 1
  const left = Math.random() * 100
  const animationDelay = Math.random() * 5
  const animationDuration = Math.random() * 10 + 5
  
  return {
    width: `${size}px`,
    height: `${size}px`,
    left: `${left}%`,
    animationDelay: `${animationDelay}s`,
    animationDuration: `${animationDuration}s`
  }
}

const handleLogin = async () => {
  if (!loginFormRef.value) return
  
  try {
    await loginFormRef.value.validate()
    loading.value = true
    authStatus.value = true
    
    await userStore.login({
      username: loginForm.username,
      password: loginForm.password,
      rememberMe: loginForm.rememberMe
    })
    
    ElMessage({
      message: '系统访问授权成功',
      type: 'success',
      customClass: 'sci-fi-message'
    })
    
    // 根据用户角色跳转
    const role = userStore.user?.role
    if (role === 'ADMIN') {
      router.push('/admin')
    } else {
      router.push('/dashboard')
    }
  } catch (error) {
    authStatus.value = false
    ElMessage({
      message: error.message || '访问授权失败',
      type: 'error',
      customClass: 'sci-fi-message'
    })
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  // 模拟系统启动效果
  setTimeout(() => {
    authStatus.value = false
  }, 1000)
})
</script>

<style lang="scss" scoped>
.sci-fi-login-container {
  min-height: 100vh;
  background: var(--bg-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  position: relative;
  overflow: hidden;
}

// 背景效果
.background-effects {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}

.circuit-lines {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: 
    linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px),
    linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px);
  background-size: 100px 100px;
  animation: circuitMove 20s linear infinite;
}

@keyframes circuitMove {
  0% { transform: translate(0, 0); }
  100% { transform: translate(100px, 100px); }
}

.floating-particles {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  
  .particle {
    position: absolute;
    background: var(--neon-blue);
    border-radius: 50%;
    opacity: 0.6;
    animation: particleFloat linear infinite;
    box-shadow: 0 0 4px var(--neon-blue-glow);
  }
}

@keyframes particleFloat {
  0% {
    transform: translateY(100vh) rotate(0deg);
    opacity: 0;
  }
  10% {
    opacity: 0.6;
  }
  90% {
    opacity: 0.6;
  }
  100% {
    transform: translateY(-50px) rotate(360deg);
    opacity: 0;
  }
}

// 登录终端
.login-terminal {
  width: 100%;
  max-width: 480px;
  background: var(--bg-card);
  border: 1px solid rgba(0, 255, 255, 0.3);
  border-radius: 16px;
  backdrop-filter: blur(20px);
  box-shadow: var(--shadow-neon);
  position: relative;
  z-index: 1;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, var(--neon-blue), transparent);
    animation: scanLine 3s ease-in-out infinite;
  }
}

// 终端头部
.terminal-header {
  background: rgba(0, 255, 255, 0.1);
  padding: 16px 24px;
  border-bottom: 1px solid rgba(0, 255, 255, 0.3);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.terminal-controls {
  display: flex;
  gap: 8px;
  
  .control-dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    
    &.red { background: var(--neon-red); }
    &.yellow { background: var(--neon-orange); }
    &.green { background: var(--neon-green); }
  }
}

.terminal-title {
  font-family: 'Orbitron', monospace;
  font-size: 14px;
  font-weight: 700;
  color: var(--neon-blue);
  text-transform: uppercase;
  letter-spacing: 2px;
}

// 系统信息
.system-info {
  padding: 24px;
  font-family: 'Rajdhani', monospace;
  
  .info-line {
    margin-bottom: 8px;
    display: flex;
    align-items: center;
    
    .prompt {
      color: var(--neon-green);
      margin-right: 8px;
      font-weight: 600;
    }
    
    .text {
      color: var(--text-secondary);
      font-size: 14px;
      
      &.typing-effect {
        animation: typing 2s steps(20) infinite;
      }
    }
  }
}

@keyframes typing {
  0%, 50% { opacity: 1; }
  51%, 100% { opacity: 0.5; }
}

// 登录表单
.login-form-container {
  padding: 0 24px 24px;
}

.sci-fi-login-form {
  .form-group {
    margin-bottom: 24px;
    
    .form-label {
      display: flex;
      align-items: center;
      color: var(--text-secondary);
      font-family: 'Rajdhani', sans-serif;
      font-size: 14px;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 8px;
      
      i {
        margin-right: 8px;
        color: var(--neon-blue);
      }
    }
    
    .input-wrapper {
      position: relative;
      
      .input-glow {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        border-radius: 8px;
        background: linear-gradient(45deg, transparent, rgba(0, 255, 255, 0.1), transparent);
        opacity: 0;
        transition: opacity var(--transition-normal) ease;
        pointer-events: none;
      }
      
      &:focus-within .input-glow {
        opacity: 1;
      }
    }
  }
  
  .form-options {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 32px;
    
    .sci-fi-checkbox {
      color: var(--text-secondary);
      font-size: 14px;
      
      :deep(.el-checkbox__input.is-checked .el-checkbox__inner) {
        background-color: var(--neon-blue);
        border-color: var(--neon-blue);
      }
    }
    
    .forgot-link {
      color: var(--text-muted);
      font-size: 14px;
      text-decoration: none;
      
      &:hover {
        color: var(--neon-blue);
      }
    }
  }
  
  .login-actions {
    margin-bottom: 32px;
    
    .access-button {
      width: 100%;
      height: 48px;
      background: linear-gradient(45deg, var(--neon-blue), var(--electric-blue));
      border: none;
      color: var(--bg-primary);
      font-family: 'Orbitron', monospace;
      font-size: 16px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
      border-radius: 8px;
      position: relative;
      overflow: hidden;
      transition: all var(--transition-normal) ease;
      
      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
        transition: left var(--transition-normal) ease;
      }
      
      &:hover {
        box-shadow: var(--shadow-neon);
        transform: translateY(-2px);
        
        &::before {
          left: 100%;
        }
      }
      
      &:active {
        transform: translateY(0);
      }
      
      &.is-loading {
        background: linear-gradient(45deg, var(--electric-blue), var(--neon-purple));
        animation: loadingPulse 1.5s ease-in-out infinite;
      }
    }
  }
  
  .register-section {
    .divider {
      text-align: center;
      margin-bottom: 16px;
      position: relative;
      
      &::before {
        content: '';
        position: absolute;
        top: 50%;
        left: 0;
        right: 0;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(0, 255, 255, 0.3), transparent);
      }
      
      span {
        background: var(--bg-card);
        color: var(--text-muted);
        padding: 0 16px;
        font-size: 14px;
        position: relative;
        z-index: 1;
      }
    }
    
    .register-text {
      text-align: center;
      color: var(--text-secondary);
      font-size: 14px;
      
      .register-link {
        color: var(--neon-blue);
        text-decoration: none;
        margin-left: 4px;
        
        &:hover {
          text-shadow: 0 0 8px var(--neon-blue-glow);
        }
      }
    }
  }
}

@keyframes loadingPulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

// 状态指示器
.status-indicators {
  padding: 16px 24px;
  border-top: 1px solid rgba(0, 255, 255, 0.2);
  display: flex;
  justify-content: space-around;
  
  .indicator {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    color: var(--text-muted);
    
    .indicator-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--text-muted);
      transition: all var(--transition-normal) ease;
    }
    
    &.active {
      color: var(--neon-green);
      
      .indicator-dot {
        background: var(--neon-green);
        box-shadow: 0 0 8px rgba(0, 255, 128, 0.5);
        animation: indicatorPulse 2s ease-in-out infinite;
      }
    }
  }
}

@keyframes indicatorPulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

// 响应式设计
@media (max-width: 768px) {
  .login-terminal {
    max-width: 100%;
    margin: 0 10px;
  }
  
  .terminal-header {
    padding: 12px 16px;
    
    .terminal-title {
      font-size: 12px;
    }
  }
  
  .system-info,
  .login-form-container {
    padding: 16px;
  }
  
  .status-indicators {
    padding: 12px 16px;
    flex-direction: column;
    gap: 8px;
  }
}

// 全局消息样式
:global(.sci-fi-message) {
  background: var(--bg-card);
  border: 1px solid rgba(0, 255, 255, 0.3);
  color: var(--text-primary);
  backdrop-filter: blur(10px);
  
  .el-message__icon {
    color: var(--neon-blue);
  }
}
</style>