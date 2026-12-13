import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001/api',
});

export const userService = {
  auth: (data: { email: string; nombre?: string }) => api.post('/users/auth', data),
};

export const personService = {
  getPersons: (usuarioId: string) => api.get(`/persons/${usuarioId}`),
  createPerson: (data: any) => api.post('/persons', data),
  updatePerson: (id: string, data: any) => api.put(`/persons/${id}`, data),
};

export const vaccineService = {
  getMasterVaccines: () => api.get('/vaccines/master'),
  registerApplication: (data: any) => api.post('/vaccines/registro', data),
};

export default api;
