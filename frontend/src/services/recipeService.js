// src/services/recipeService.js
import api from './api';

export const getRecipes = (params) => api.get('/recipes', { params });
export const getRecipeById = (id) => api.get(`/recipes/${id}`);
export const createRecipe = (formData) =>
  api.post('/recipes', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const toggleLike = (id) => api.put(`/recipes/${id}/like`);
export const addReview = (id, data) => api.post(`/recipes/${id}/reviews`, data);
