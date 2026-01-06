import axios from 'axios';
import { useStore } from '../store';

const api = axios.create({
  baseURL: '/api', // через Vite proxy
});

api.interceptors.request.use((config) => {
  const { user } = useStore.getState();
  if (user?.access) {
    config.headers.Authorization = `Bearer ${user.access}`;
  }
  return config;
});

export default api;