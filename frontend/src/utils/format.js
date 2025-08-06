/**
 * 格式化工具类
 */

/**
 * 格式化日期时间
 * @param {string|Date} date 日期
 * @param {string} format 格式 'YYYY-MM-DD' | 'YYYY-MM-DD HH:mm:ss'
 * @returns {string} 格式化后的日期字符串
 */
export function formatDate(date, format = 'YYYY-MM-DD HH:mm:ss') {
  if (!date) return ''
  
  const d = new Date(date)
  if (isNaN(d.getTime())) return ''
  
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const hours = String(d.getHours()).padStart(2, '0')
  const minutes = String(d.getMinutes()).padStart(2, '0')
  const seconds = String(d.getSeconds()).padStart(2, '0')
  
  if (format === 'YYYY-MM-DD') {
    return `${year}-${month}-${day}`
  }
  
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
}

/**
 * 格式化文件大小
 * @param {number} bytes 字节数
 * @returns {string} 格式化后的文件大小
 */
export function formatFileSize(bytes) {
  if (!bytes || bytes === 0) return '0 B'
  
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

/**
 * 格式化状态文本
 * @param {string} status 状态值
 * @param {string} type 类型 'application' | 'user' | 'competition'
 * @returns {string} 格式化后的状态文本
 */
export function formatStatus(status, type = 'application') {
  const statusMap = {
    application: {
      'PENDING': '待审核',
      'APPROVED': '已通过',
      'REJECTED': '已拒绝'
    },
    user: {
      'ACTIVE': '正常',
      'INACTIVE': '禁用'
    },
    competition: {
      'ACTIVE': '进行中',
      'INACTIVE': '已结束'
    }
  }
  
  return statusMap[type]?.[status] || status
}

/**
 * 格式化角色文本
 * @param {string} role 角色值
 * @returns {string} 格式化后的角色文本
 */
export function formatRole(role) {
  const roleMap = {
    'STUDENT': '学生',
    'TEACHER': '教师',
    'ADMIN': '管理员'
  }
  
  return roleMap[role] || role
}

/**
 * 格式化竞赛级别
 * @param {string} level 级别值
 * @returns {string} 格式化后的级别文本
 */
export function formatLevel(level) {
  const levelMap = {
    'NATIONAL': '国家级',
    'PROVINCIAL': '省级',
    'MUNICIPAL': '市级',
    'SCHOOL': '校级'
  }
  
  return levelMap[level] || level
}

/**
 * 格式化获奖等级
 * @param {string} award 获奖等级
 * @returns {string} 格式化后的获奖等级
 */
export function formatAward(award) {
  if (!award) return '无'
  return award
}

/**
 * 截取文本
 * @param {string} text 文本
 * @param {number} length 长度
 * @returns {string} 截取后的文本
 */
export function truncateText(text, length = 50) {
  if (!text) return ''
  if (text.length <= length) return text
  return text.substring(0, length) + '...'
}

/**
 * 格式化分数
 * @param {number} score 分数
 * @returns {string} 格式化后的分数
 */
export function formatScore(score) {
  if (score === null || score === undefined) return '0'
  return score.toString()
}