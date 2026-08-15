import api from './api';

export const emergencyService = {
  getContacts: async (params = {}) => {
    const response = await api.get('/emergency/contacts/', { params });
    return response.data;
  }
};
