<template>
  <div id="app">
    <!-- 科幻背景网格 -->
    <div class="grid-background"></div>
    
    <!-- 粒子背景效果 -->
    <div class="particles-container">
      <div v-for="i in 50" :key="i" class="particle" :style="getParticleStyle(i)"></div>
    </div>
    
    <!-- 主内容区域 -->
    <transition name="page" mode="out-in">
      <router-view />
    </transition>
    
    <!-- 全局加载指示器 -->
    <div v-if="isLoading" class="global-loading">
      <div class="sci-fi-loading">
        <div class="loading-spinner"></div>
        <div class="loading-text">系统初始化中...</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref, computed } from 'vue'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()
const isLoading = ref(true)

// 生成粒子样式
const getParticleStyle = (index) => {
  const size = Math.random() * 3 + 1
  const left = Math.random() * 100
  const animationDelay = Math.random() * 10
  const animationDuration = Math.random() * 20 + 10
  
  return {
    width: `${size}px`,
    height: `${size}px`,
    left: `${left}%`,
    animationDelay: `${animationDelay}s`,
    animationDuration: `${animationDuration}s`
  }
}

onMounted(async () => {
  // 应用启动时检查登录状态
  try {
    await userStore.checkAuth()
  } catch (error) {
    console.log('用户未登录或token已过期')
  } finally {
    // 模拟加载时间，展示科幻启动效果
    setTimeout(() => {
      isLoading.value = false
    }, 2000)
  }
})
</script>

<style lang="scss">
// 导入科幻主题
@import '@/styles/sci-fi-theme.scss';

#app {
  height: 100vh;
  width: 100vw;
  position: relative;
  overflow-x: hidden;
}

// 粒子动画容器
.particles-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: -1;
  
  .particle {
    position: absolute;
    background: var(--neon-blue);
    border-radius: 50%;
    opacity: 0.6;
    animation: float linear infinite;
    box-shadow: 0 0 6px var(--neon-blue-glow);
  }
}

@keyframes float {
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
    transform: translateY(-100px) rotate(360deg);
    opacity: 0;
  }
}

// 全局加载界面
.global-loading {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: var(--bg-primary);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  
  .sci-fi-loading {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 24px;
    
    .loading-text {
      color: var(--neon-blue);
      font-family: 'Orbitron', monospace;
      font-size: 18px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 2px;
      animation: textGlow 2s ease-in-out infinite alternate;
    }
  }
}

@keyframes textGlow {
  0% {
    text-shadow: 0 0 10px var(--neon-blue-glow);
    opacity: 0.8;
  }
  100% {
    text-shadow: 0 0 20px var(--neon-blue-glow), 0 0 30px var(--neon-blue-glow);
    opacity: 1;
  }
}

// 页面容器样式
.page-container {
  min-height: 100vh;
  background: transparent;
  position: relative;
  z-index: 1;
}

.content-wrapper {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  position: relative;
}

// 科幻页面切换动画
.page-enter-active {
  transition: all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.page-leave-active {
  transition: all 0.4s cubic-bezier(0.55, 0.055, 0.675, 0.19);
}

.page-enter-from {
  opacity: 0;
  transform: translateX(50px) scale(0.95);
}

.page-leave-to {
  opacity: 0;
  transform: translateX(-50px) scale(1.05);
}

// 响应式设计
@media (max-width: 768px) {
  .content-wrapper {
    padding: 10px;
  }
  
  .particles-container .particle {
    display: none; // 移动端隐藏粒子效果以提升性能
  }
}

// 全局科幻元素样式覆盖
.el-button {
  position: relative;
  padding: 12px 24px;
  background: transparent;
  border: 2px solid var(--neon-blue);
  color: var(--neon-blue);
  font-family: 'Orbitron', monospace;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  cursor: pointer;
  transition: all var(--transition-normal) ease;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, var(--neon-blue-glow), transparent);
    transition: left var(--transition-normal) ease;
  }
  
  &:hover {
    color: var(--bg-primary);
    box-shadow: var(--border-glow);
    transform: translateY(-2px);
    
    &::before {
      left: 100%;
    }
  }
  
  &.el-button--primary {
    background: linear-gradient(45deg, var(--neon-blue), var(--electric-blue));
    border-color: var(--neon-blue);
    color: var(--bg-primary);
    
    &:hover {
      box-shadow: var(--shadow-neon);
    }
  }
  
  &.el-button--danger {
    border-color: var(--neon-red);
    color: var(--neon-red);
    
    &:hover {
      box-shadow: 0 0 20px rgba(255, 0, 64, 0.5);
    }
  }
  
  &.el-button--success {
    border-color: var(--neon-green);
    color: var(--neon-green);
    
    &:hover {
      box-shadow: 0 0 20px rgba(0, 255, 128, 0.5);
    }
  }
}

.el-card {
  background: var(--bg-card);
  border: 1px solid rgba(0, 255, 255, 0.3);
  border-radius: 12px;
  backdrop-filter: blur(10px);
  transition: all var(--transition-normal) ease;
  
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
  
  &:hover {
    border-color: var(--neon-blue);
    box-shadow: var(--shadow-neon);
    transform: translateY(-4px);
  }
}

// 状态标签样式
.status-tag {
  padding: 4px 12px;
  border-radius: 20px;
  font-family: 'Orbitron', monospace;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    animation: shimmer 2s infinite;
  }
  
  &.draft {
    background: rgba(102, 102, 153, 0.2);
    border: 1px solid var(--text-muted);
    color: var(--text-muted);
  }
  
  &.submitted {
    background: rgba(0, 128, 255, 0.2);
    border: 1px solid var(--electric-blue);
    color: var(--electric-blue);
  }
  
  &.approved {
    background: rgba(0, 255, 128, 0.2);
    border: 1px solid var(--neon-green);
    color: var(--neon-green);
  }
  
  &.rejected {
    background: rgba(255, 0, 64, 0.2);
    border: 1px solid var(--neon-red);
    color: var(--neon-red);
  }
  
  &.under-review {
    background: rgba(255, 128, 0, 0.2);
    border: 1px solid var(--neon-orange);
    color: var(--neon-orange);
  }
}
</style>
