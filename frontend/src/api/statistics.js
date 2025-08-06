import api from './index'

export const statisticsApi = {
  // 获取系统总体统计信息（管理员）
  getSystemOverview() {
    return api.get('/statistics/overview')
  },

  // 获取用户统计信息
  getUserStatistics() {
    return api.get('/statistics/user')
  },

  // 获取申请统计信息（管理员/教师）
  getApplicationStatistics(period) {
    return api.get('/statistics/applications', {
      params: { period }
    })
  },

  // 获取竞赛统计信息
  getCompetitionStatistics() {
    return api.get('/statistics/competitions')
  },

  // 获取用户活跃度统计（管理员）
  getUserActivityStatistics(period) {
    return api.get('/statistics/user-activity', {
      params: { period }
    })
  },

  // 获取排行榜数据
  getLeaderboard(limit = 10, type) {
    return api.get('/statistics/leaderboard', {
      params: { limit, type }
    })
  },

  // 获取月度趋势数据（管理员）
  getTrendData(months = 12) {
    return api.get('/statistics/trends', {
      params: { months }
    })
  }
}