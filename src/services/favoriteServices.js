import axios from 'axios';

const API_URL = `${import.meta.env.VITE_BACKEND_API_URL || 'http://localhost:3000'}/api/favorites`;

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

