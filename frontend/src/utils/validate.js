/**
 * 表单验证工具类
 */

/**
 * 验证邮箱格式
 * @param {string} email 邮箱地址
 * @returns {boolean} 是否有效
 */
export function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * 验证手机号格式
 * @param {string} phone 手机号
 * @returns {boolean} 是否有效
 */
export function validatePhone(phone) {
  const phoneRegex = /^1[3-9]\d{9}$/
  return phoneRegex.test(phone)
}

/**
 * 验证学号格式
 * @param {string} studentId 学号
 * @returns {boolean} 是否有效
 */
export function validateStudentId(studentId) {
  // 学号格式：4位年份 + 3位数字
  const studentIdRegex = /^20\d{2}\d{3}$/
  return studentIdRegex.test(studentId)
}

/**
 * 验证密码强度
 * @param {string} password 密码
 * @returns {object} 验证结果
 */
export function validatePassword(password) {
  const result = {
    valid: true,
    message: '',
    strength: 0
  }
  
  if (!password) {
    result.valid = false
    result.message = '密码不能为空'
    return result
  }
  
  if (password.length < 6) {
    result.valid = false
    result.message = '密码长度至少6位'
    return result
  }
  
  if (password.length > 20) {
    result.valid = false
    result.message = '密码长度不能超过20位'
    return result
  }
  
  // 计算密码强度
  let strength = 0
  if (/[a-z]/.test(password)) strength++
  if (/[A-Z]/.test(password)) strength++
  if (/\d/.test(password)) strength++
  if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength++
  
  result.strength = strength
  
  if (strength < 2) {
    result.message = '密码强度较弱，建议包含字母和数字'
  } else if (strength < 3) {
    result.message = '密码强度中等'
  } else {
    result.message = '密码强度较强'
  }
  
  return result
}

/**
 * 验证用户名格式
 * @param {string} username 用户名
 * @returns {object} 验证结果
 */
export function validateUsername(username) {
  const result = {
    valid: true,
    message: ''
  }
  
  if (!username) {
    result.valid = false
    result.message = '用户名不能为空'
    return result
  }
  
  if (username.length < 3) {
    result.valid = false
    result.message = '用户名长度至少3位'
    return result
  }
  
  if (username.length > 20) {
    result.valid = false
    result.message = '用户名长度不能超过20位'
    return result
  }
  
  // 只允许字母、数字、下划线
  const usernameRegex = /^[a-zA-Z0-9_]+$/
  if (!usernameRegex.test(username)) {
    result.valid = false
    result.message = '用户名只能包含字母、数字和下划线'
    return result
  }
  
  return result
}

/**
 * 验证文件类型
 * @param {File} file 文件对象
 * @param {Array} allowedTypes 允许的文件类型
 * @returns {object} 验证结果
 */
export function validateFileType(file, allowedTypes = ['image/jpeg', 'image/png', 'application/pdf']) {
  const result = {
    valid: true,
    message: ''
  }
  
  if (!file) {
    result.valid = false
    result.message = '请选择文件'
    return result
  }
  
  if (!allowedTypes.includes(file.type)) {
    result.valid = false
    result.message = `不支持的文件类型，支持的类型：${allowedTypes.join(', ')}`
    return result
  }
  
  return result
}

/**
 * 验证文件大小
 * @param {File} file 文件对象
 * @param {number} maxSize 最大文件大小（字节）
 * @returns {object} 验证结果
 */
export function validateFileSize(file, maxSize = 10 * 1024 * 1024) { // 默认10MB
  const result = {
    valid: true,
    message: ''
  }
  
  if (!file) {
    result.valid = false
    result.message = '请选择文件'
    return result
  }
  
  if (file.size > maxSize) {
    const maxSizeMB = Math.round(maxSize / 1024 / 1024)
    result.valid = false
    result.message = `文件大小不能超过${maxSizeMB}MB`
    return result
  }
  
  return result
}

/**
 * 验证必填字段
 * @param {any} value 值
 * @param {string} fieldName 字段名
 * @returns {object} 验证结果
 */
export function validateRequired(value, fieldName = '此字段') {
  const result = {
    valid: true,
    message: ''
  }
  
  if (value === null || value === undefined || value === '') {
    result.valid = false
    result.message = `${fieldName}不能为空`
    return result
  }
  
  if (typeof value === 'string' && value.trim() === '') {
    result.valid = false
    result.message = `${fieldName}不能为空`
    return result
  }
  
  return result
}

/**
 * 验证数字范围
 * @param {number} value 数值
 * @param {number} min 最小值
 * @param {number} max 最大值
 * @param {string} fieldName 字段名
 * @returns {object} 验证结果
 */
export function validateNumberRange(value, min, max, fieldName = '数值') {
  const result = {
    valid: true,
    message: ''
  }
  
  if (isNaN(value)) {
    result.valid = false
    result.message = `${fieldName}必须是数字`
    return result
  }
  
  if (value < min || value > max) {
    result.valid = false
    result.message = `${fieldName}必须在${min}-${max}之间`
    return result
  }
  
  return result
}

/**
 * Element Plus 表单验证规则生成器
 */
export const createRules = {
  // 必填规则
  required: (message = '此字段为必填项') => ({
    required: true,
    message,
    trigger: 'blur'
  }),
  
  // 邮箱规则
  email: () => ({
    validator: (rule, value, callback) => {
      if (value && !validateEmail(value)) {
        callback(new Error('请输入有效的邮箱地址'))
      } else {
        callback()
      }
    },
    trigger: 'blur'
  }),
  
  // 手机号规则
  phone: () => ({
    validator: (rule, value, callback) => {
      if (value && !validatePhone(value)) {
        callback(new Error('请输入有效的手机号'))
      } else {
        callback()
      }
    },
    trigger: 'blur'
  }),
  
  // 学号规则
  studentId: () => ({
    validator: (rule, value, callback) => {
      if (value && !validateStudentId(value)) {
        callback(new Error('请输入有效的学号（如：2021001）'))
      } else {
        callback()
      }
    },
    trigger: 'blur'
  }),
  
  // 用户名规则
  username: () => ({
    validator: (rule, value, callback) => {
      const result = validateUsername(value)
      if (!result.valid) {
        callback(new Error(result.message))
      } else {
        callback()
      }
    },
    trigger: 'blur'
  }),
  
  // 密码规则
  password: () => ({
    validator: (rule, value, callback) => {
      const result = validatePassword(value)
      if (!result.valid) {
        callback(new Error(result.message))
      } else {
        callback()
      }
    },
    trigger: 'blur'
  }),
  
  // 确认密码规则
  confirmPassword: (passwordField) => ({
    validator: (rule, value, callback) => {
      if (value !== passwordField) {
        callback(new Error('两次输入的密码不一致'))
      } else {
        callback()
      }
    },
    trigger: 'blur'
  }),
  
  // 长度限制规则
  length: (min, max, message) => ({
    min,
    max,
    message: message || `长度在 ${min} 到 ${max} 个字符`,
    trigger: 'blur'
  })
}