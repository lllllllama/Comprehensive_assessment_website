import api from './index'

export const competitionApi = {
  // 获取所有竞赛
  getAllCompetitions(params = {}) {
    return api.get('/competitions', { params })
  },

  // 获取竞赛详情
  getCompetitionById(id) {
    return api.get(`/competitions/${id}`)
  },

  // 创建竞赛（管理员）
  createCompetition(data) {
    return api.post('/competitions', data)
  },

  // 更新竞赛（管理员）
  updateCompetition(id, data) {
    return api.put(`/competitions/${id}`, data)
  },

  // 删除竞赛（管理员）
  deleteCompetition(id) {
    return api.delete(`/competitions/${id}`)
  },

  // 根据类型获取竞赛
  getCompetitionsByType(type) {
    return api.get('/competitions', {
      params: { type }
    })
  },

  // 根据状态获取竞赛
  getCompetitionsByStatus(status) {
    return api.get('/competitions', {
      params: { status }
    })
  },

  // 搜索竞赛
  searchCompetitions(keyword) {
    return api.get('/competitions', {
      params: { keyword }
    })
  },

  // 获取热门竞赛
  getPopularCompetitions(limit = 10) {
    return api.get('/competitions/popular', {
      params: { limit }
    })
  },

  // 获取最新竞赛
  getLatestCompetitions(limit = 10) {
    return api.get('/competitions/latest', {
      params: { limit }
    })
  }
}