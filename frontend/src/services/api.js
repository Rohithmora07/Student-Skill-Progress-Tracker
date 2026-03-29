import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

const api = axios.create({ baseURL: BASE_URL });

export const getStudents  = ()           => api.get('/students');
export const createStudent = (data)      => api.post('/students', data);
export const updateStudent = (id, data)  => api.put(`/students/${id}`, data);
export const deleteStudent = (id)        => api.delete(`/students/${id}`);
