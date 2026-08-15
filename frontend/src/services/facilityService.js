import api from './api';

export const facilityService = {
  getFacilities: async (params = {}) => {
    const response = await api.get('/facilities/', { params });
    return response.data;
  },

  getFacilityById: async (id) => {
    const response = await api.get(`/facilities/${id}/`);
    return response.data;
  },

  createProviderFacility: async (facilityData) => {
    const response = await api.post('/facilities/provider/', facilityData);
    return response.data;
  },

  getProviderFacilities: async () => {
    const response = await api.get('/facilities/provider/');
    return response.data;
  },

  updateProviderFacility: async (id, data) => {
    const response = await api.put(`/facilities/provider/${id}/`, data);
    return response.data;
  },

  deleteProviderFacility: async (id) => {
    const response = await api.delete(`/facilities/provider/${id}/`);
    return response.data;
  },

  verifyFacility: async (id, verifiedStatus) => {
    const response = await api.post(`/facilities/admin/verify/${id}/`, { verified: verifiedStatus });
    return response.data;
  }
};
