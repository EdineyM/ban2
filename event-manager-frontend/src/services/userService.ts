import api from '@/lib/api';
import { User } from '@/types';

export const userService = {
  getAll: async () => {
    const response = await api.get<User[]>('/users');
    return response.data;
  },

  getById: async (id: string) => {
    const response = await api.get<User>(`/users/${id}`);
    return response.data;
  },

  getByRole: async (role: string) => {
    const response = await api.get<User[]>(`/users/role/${role}`);
    return response.data;
  },

  create: async (user: Partial<User>) => {
    const response = await api.post<User>('/users', user);
    return response.data;
  },

  update: async (id: string, user: Partial<User>) => {
    const response = await api.put<User>(`/users/${id}`, user);
    return response.data;
  },

  delete: async (id: string) => {
    await api.delete(`/users/${id}`);
  },
};
