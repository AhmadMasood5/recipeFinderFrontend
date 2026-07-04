import axios from 'axios';

const normalizeBaseUrl = (value) => (value ? value.replace(/\/$/, '') : '');
const backendBaseUrl = normalizeBaseUrl(import.meta.env.VITE_BACKEND_API_URL || 'https://recipefinderbackend-cmb6.onrender.com');
const API_URL = `${backendBaseUrl}/api/favorites`;

const getAuthConfig = () => {
  const token = localStorage.getItem('token');

  if (!token) {
    throw new Error('Unauthorized');
  }

  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export const addRecipe = async (recipeId) => {
  try {
    const response = await axios.post(API_URL, { recipeId }, getAuthConfig());
    return response.data;
  } catch (err) {
    throw err.response?.data || { message: 'Failed to add favorite' };
  }
};

export const getFavorites = async () => {
  try {
    const response = await axios.get(API_URL, getAuthConfig());
    return response.data.favorites || [];
  } catch (err) {
    throw err.response?.data || { message: 'Failed to load favorites' };
  }
};

export const removeFavorites = async (recipeId) => {
  try {
    const response = await axios.delete(`${API_URL}/${recipeId}`, getAuthConfig());
    return response.data;
  } catch (err) {
    throw err.response?.data || { message: 'Failed to remove favorite' };
  }
};

