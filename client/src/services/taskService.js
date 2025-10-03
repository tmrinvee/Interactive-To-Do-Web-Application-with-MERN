import axios from 'axios';

const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

export const fetchTasks = async (category) => {
  const params = category && category !== 'all' ? { category } : undefined;
  const { data } = await http.get('/tasks', { params });
  return data;
};

export const createTask = async (payload) => {
  const { data } = await http.post('/tasks', payload);
  return data;
};

export const updateTask = async (id, payload) => {
  const { data } = await http.put(`/tasks/${id}`, payload);
  return data;
};

export const deleteTask = async (id) => {
  await http.delete(`/tasks/${id}`);
};
