// src/services/mealService.js
import api from './api';

export const generateMealPlan = (prefs) => api.post('/meals/generate', prefs);
export const getMyPlans = () => api.get('/meals');
export const getPlanById = (id) => api.get(`/meals/${id}`);
export const savePlan = (id, title) => api.put(`/meals/${id}/save`, { title });
export const toggleFavoritePlan = (id) => api.put(`/meals/${id}/favorite`);
export const deletePlan = (id) => api.delete(`/meals/${id}`);
