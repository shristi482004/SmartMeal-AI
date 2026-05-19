// src/services/api.js
import axios from 'axios';
import { API_BASE } from '../constants';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

// Attach stored JWT token to every request automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('sma_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 — auto logout if token expired
api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('sma_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
