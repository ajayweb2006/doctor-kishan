import api from './api';

export const symptomService = {
  getSymptoms: async () => {
    const response = await api.get('/symptoms/');
    return response.data;
  },

  evaluateSymptoms: async (symptomCheckData) => {
    const response = await api.post('/symptoms/evaluate/', symptomCheckData);
    return response.data;
  },

  getHistory: async () => {
    const response = await api.get('/symptoms/history/');
    return response.data;
  },

  deleteHistoryItem: async (id) => {
    const response = await api.delete(`/symptoms/history/${id}/`);
    return response.data;
  }
};
