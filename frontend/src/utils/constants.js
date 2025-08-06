/**
 * 系统常量配置
 */

// 用户角色
export const USER_ROLES = {
  STUDENT: 'STUDENT',
  TEACHER: 'TEACHER',
  ADMIN: 'ADMIN'
}

// 用户角色显示名称
export const USER_ROLE_NAMES = {
  [USER_ROLES.STUDENT]: '学生',
  [USER_ROLES.TEACHER]: '教师',
  [USER_ROLES.ADMIN]: '管理员'
}

// 用户状态
export const USER_STATUS = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE'
}

// 用户状态显示名称
export const USER_STATUS_NAMES = {
  [USER_STATUS.ACTIVE]: '正常',
  [USER_STATUS.INACTIVE]: '禁用'
}

// 申请状态
export const APPLICATION_STATUS = {
  PENDING: 'PENDING',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED'
}

// 申请状态显示名称
export const APPLICATION_STATUS_NAMES = {
  [APPLICATION_STATUS.PENDING]: '待审核',
  [APPLICATION_STATUS.APPROVED]: '已通过',
  [APPLICATION_STATUS.REJECTED]: '已拒绝'
}

// 申请状态颜色
export const APPLICATION_STATUS_COLORS = {
  [APPLICATION_STATUS.PENDING]: 'warning',
  [APPLICATION_STATUS.APPROVED]: 'success',
  [APPLICATION_STATUS.REJECTED]: 'danger'
}

// 竞赛状态
export const COMPETITION_STATUS = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE'
}

// 竞赛状态显示名称
export const COMPETITION_STATUS_NAMES = {
  [COMPETITION_STATUS.ACTIVE]: '进行中',
  [COMPETITION_STATUS.INACTIVE]: '已结束'
}

// 竞赛级别
export const COMPETITION_LEVELS = {
  NATIONAL: 'NATIONAL',
  PROVINCIAL: 'PROVINCIAL',
  MUNICIPAL: 'MUNICIPAL',
  SCHOOL: 'SCHOOL'
}

// 竞赛级别显示名称
export const COMPETITION_LEVEL_NAMES = {
  [COMPETITION_LEVELS.NATIONAL]: '国家级',
  [COMPETITION_LEVELS.PROVINCIAL]: '省级',
  [COMPETITION_LEVELS.MUNICIPAL]: '市级',
  [COMPETITION_LEVELS.SCHOOL]: '校级'
}

// 竞赛级别分数权重
export const COMPETITION_LEVEL_WEIGHTS = {
  [COMPETITION_LEVELS.NATIONAL]: 2.0,
  [COMPETITION_LEVELS.PROVINCIAL]: 1.5,
  [COMPETITION_LEVELS.MUNICIPAL]: 1.2,
  [COMPETITION_LEVELS.SCHOOL]: 1.0
}

// 审核状态
export const REVIEW_STATUS = {
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED'
}

// 审核状态显示名称
export const REVIEW_STATUS_NAMES = {
  [REVIEW_STATUS.APPROVED]: '通过',
  [REVIEW_STATUS.REJECTED]: '拒绝'
}

// 文件类型
export const FILE_TYPES = {
  IMAGE: 'image',
  DOCUMENT: 'document',
  OTHER: 'other'
}

// 支持的文件类型
export const ALLOWED_FILE_TYPES = {
  IMAGE: ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'],
  DOCUMENT: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  EXCEL: ['application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet']
}

// 文件大小限制（字节）
export const FILE_SIZE_LIMITS = {
  IMAGE: 5 * 1024 * 1024, // 5MB
  DOCUMENT: 10 * 1024 * 1024, // 10MB
  DEFAULT: 10 * 1024 * 1024 // 10MB
}

// 分页配置
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZES: [10, 20, 50, 100],
  DEFAULT_PAGE: 1
}

// 日期格式
export const DATE_FORMATS = {
  DATE: 'YYYY-MM-DD',
  DATETIME: 'YYYY-MM-DD HH:mm:ss',
  TIME: 'HH:mm:ss'
}

// API响应状态码
export const API_STATUS_CODES = {
  SUCCESS: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500
}

// 本地存储键名
export const STORAGE_KEYS = {
  TOKEN: 'token',
  REFRESH_TOKEN: 'refreshToken',
  USER_INFO: 'userInfo',
  THEME: 'theme',
  LANGUAGE: 'language'
}

// 路由名称
export const ROUTE_NAMES = {
  LOGIN: 'Login',
  REGISTER: 'Register',
  DASHBOARD: 'Dashboard',
  APPLICATIONS: 'Applications',
  CREATE_APPLICATION: 'CreateApplication',
  APPLICATION_DETAIL: 'ApplicationDetail',
  COMPETITIONS: 'Competitions',
  LEADERBOARD: 'Leaderboard',
  PROFILE: 'Profile',
  ADMIN: 'Admin',
  ADMIN_DASHBOARD: 'AdminDashboard',
  ADMIN_APPLICATIONS: 'AdminApplications',
  ADMIN_COMPETITIONS: 'AdminCompetitions',
  ADMIN_USERS: 'AdminUsers',
  ADMIN_SETTINGS: 'AdminSettings'
}

// 菜单配置
export const MENU_ITEMS = {
  STUDENT: [
    {
      title: '仪表板',
      icon: 'Dashboard',
      route: ROUTE_NAMES.DASHBOARD
    },
    {
      title: '我的申请',
      icon: 'Document',
      route: ROUTE_NAMES.APPLICATIONS
    },
    {
      title: '竞赛列表',
      icon: 'Trophy',
      route: ROUTE_NAMES.COMPETITIONS
    },
    {
      title: '排行榜',
      icon: 'TrendCharts',
      route: ROUTE_NAMES.LEADERBOARD
    },
    {
      title: '个人资料',
      icon: 'User',
      route: ROUTE_NAMES.PROFILE
    }
  ],
  TEACHER: [
    {
      title: '仪表板',
      icon: 'Dashboard',
      route: ROUTE_NAMES.DASHBOARD
    },
    {
      title: '申请审核',
      icon: 'Document',
      route: ROUTE_NAMES.ADMIN_APPLICATIONS
    },
    {
      title: '竞赛管理',
      icon: 'Trophy',
      route: ROUTE_NAMES.ADMIN_COMPETITIONS
    },
    {
      title: '排行榜',
      icon: 'TrendCharts',
      route: ROUTE_NAMES.LEADERBOARD
    },
    {
      title: '个人资料',
      icon: 'User',
      route: ROUTE_NAMES.PROFILE
    }
  ],
  ADMIN: [
    {
      title: '仪表板',
      icon: 'Dashboard',
      route: ROUTE_NAMES.ADMIN_DASHBOARD
    },
    {
      title: '申请管理',
      icon: 'Document',
      route: ROUTE_NAMES.ADMIN_APPLICATIONS
    },
    {
      title: '竞赛管理',
      icon: 'Trophy',
      route: ROUTE_NAMES.ADMIN_COMPETITIONS
    },
    {
      title: '用户管理',
      icon: 'User',
      route: ROUTE_NAMES.ADMIN_USERS
    },
    {
      title: '系统设置',
      icon: 'Setting',
      route: ROUTE_NAMES.ADMIN_SETTINGS
    }
  ]
}

// 主题配置
export const THEMES = {
  LIGHT: 'light',
  DARK: 'dark'
}

// 语言配置
export const LANGUAGES = {
  ZH_CN: 'zh-cn',
  EN_US: 'en-us'
}

// 系统配置
export const SYSTEM_CONFIG = {
  APP_NAME: '学生综合评价加分系统',
  APP_VERSION: '1.0.0',
  COPYRIGHT: '© 2024 学生综合评价加分系统',
  CONTACT_EMAIL: 'admin@example.com'
}

// 默认头像
export const DEFAULT_AVATAR = '/src/assets/images/default-avatar.png'

// 空状态图片
export const EMPTY_IMAGE = '/src/assets/images/empty.png'

// 错误状态图片
export const ERROR_IMAGE = '/src/assets/images/error.png'

// 加载状态配置
export const LOADING_CONFIG = {
  TEXT: '加载中...',
  SPINNER: 'el-icon-loading',
  BACKGROUND: 'rgba(0, 0, 0, 0.7)'
}

// 消息提示配置
export const MESSAGE_CONFIG = {
  DURATION: 3000,
  SHOW_CLOSE: true
}

// 确认对话框配置
export const CONFIRM_CONFIG = {
  TITLE: '提示',
  CONFIRM_BUTTON_TEXT: '确定',
  CANCEL_BUTTON_TEXT: '取消',
  TYPE: 'warning'
}

// 表格配置
export const TABLE_CONFIG = {
  STRIPE: true,
  BORDER: true,
  SIZE: 'default',
  EMPTY_TEXT: '暂无数据'
}

// 表单配置
export const FORM_CONFIG = {
  LABEL_WIDTH: '120px',
  SIZE: 'default',
  VALIDATE_ON_RULE_CHANGE: false
}