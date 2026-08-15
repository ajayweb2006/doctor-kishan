import api from './api';

export const adminService = {
  getDashboardStats: async () => {
    const response = await api.get('/auth/admin/dashboard/');
    return response.data;
  },

  getUsersList: async () => {
    const response = await api.get('/auth/admin/users/');
    return response.data;
  }
};
