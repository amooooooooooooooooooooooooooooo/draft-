import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to all requests
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authService = {
  login: (username, password) =>
    axiosInstance.post('/auth/login', { username, password }),
  register: (username, password, email, role) =>
    axiosInstance.post('/auth/register', { username, password, email, role }),
  getCurrentUser: () => axiosInstance.get('/auth/me'),
};

export const photoService = {
  upload: (file, photoDate) => {
    const formData = new FormData();
    formData.append('image', file);
    formData.append('photoDate', photoDate);
    return axiosInstance.post('/photos/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  getAll: (limit = 20, offset = 0) =>
    axiosInstance.get('/photos/all', { params: { limit, offset } }),
  getByDateRange: (startDate, endDate, limit = 20, offset = 0) =>
    axiosInstance.get('/photos/by-date', {
      params: { startDate, endDate, limit, offset },
    }),
  getById: (id) => axiosInstance.get(`/photos/${id}`),
  delete: (id) => axiosInstance.delete(`/photos/${id}`),
};

export const flagService = {
  create: (photoId, reason, notes) =>
    axiosInstance.post('/flags', { photoId, reason, notes }),
  getAll: (limit = 20, offset = 0) =>
    axiosInstance.get('/flags/all', { params: { limit, offset } }),
  getUserFlags: (limit = 20, offset = 0) =>
    axiosInstance.get('/flags/my-flags', { params: { limit, offset } }),
  getByDateRange: (startDate, endDate, limit = 20, offset = 0) =>
    axiosInstance.get('/flags/by-date', {
      params: { startDate, endDate, limit, offset },
    }),
  getPhotoFlags: (photoId) => axiosInstance.get(`/flags/photo/${photoId}`),
  update: (id, reason, notes, status) =>
    axiosInstance.put(`/flags/${id}`, { reason, notes, status }),
  delete: (id) => axiosInstance.delete(`/flags/${id}`),
};

export const analyticsService = {
  getSummary: () => axiosInstance.get('/analytics/summary'),
  getDailyStats: (days = 30) =>
    axiosInstance.get('/analytics/daily-stats', { params: { days } }),
  getTrendData: (days = 30) =>
    axiosInstance.get('/analytics/trend', { params: { days } }),
  getHistoricalRecords: (startDate, endDate, limit = 50, offset = 0) =>
    axiosInstance.get('/analytics/history', {
      params: { startDate, endDate, limit, offset },
    }),
  exportReport: (startDate, endDate) =>
    axiosInstance.get('/analytics/export', {
      params: { startDate, endDate },
      responseType: 'blob',
    }),
};

export default axiosInstance;
