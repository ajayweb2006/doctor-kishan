import api from './api';

export const healthService = {
  getArticles: async (params = {}) => {
    const response = await api.get('/health-info/', { params });
    return response.data;
  },

  getArticleById: async (id) => {
    const response = await api.get(`/health-info/${id}/`);
    return response.data;
  }
};
