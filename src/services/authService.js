import axios from 'axios';

const normalizeBaseUrl = (value) => (value ? value.replace(/\/$/, '') : '');
const backendBaseUrl = normalizeBaseUrl(import.meta.env.VITE_BACKEND_API_URL || 'https://recipefinderbackend-cmb6.onrender.com');
const BACKEND_URL = `${backendBaseUrl}/api/users`;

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

