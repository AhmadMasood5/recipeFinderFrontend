import axios from 'axios';

const BACKEND_URL = `${import.meta.env.VITE_BACKEND_API_URL || 'http://localhost:3000'}/api/users`;

export const register = async (userData) => {
  try {
    const response = await axios.post(`${BACKEND_URL}/register`, userData);
    return response.data;
  } catch (err) {
    throw err.response?.data || { message: 'Registration failed' };
  }
};

export const login = async (userData) => {
  try {
    const response = await axios.post(`${BACKEND_URL}/login`, userData);
    return response.data;
  } catch (err) {
    throw err.response?.data || { message: 'Login failed' };
  }
};

