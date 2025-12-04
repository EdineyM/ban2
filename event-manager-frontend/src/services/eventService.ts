import api from '@/lib/api';
import { Event } from '@/types';

export const eventService = {
  getAll: async () => {
    const response = await api.get<Event[]>('/events');
    return response.data;
  },

  getById: async (id: string) => {
    const response = await api.get<Event>(`/events/${id}`);
    return response.data;
  },

  getByOrganizer: async (organizerId: string) => {
    const response = await api.get<Event[]>(`/events/organizer/${organizerId}`);
    return response.data;
  },

  getByCategory: async (categoryId: string) => {
    const response = await api.get<Event[]>(`/events/category/${categoryId}`);
    return response.data;
  },

  getByStatus: async (status: string) => {
    const response = await api.get<Event[]>(`/events/status/${status}`);
    return response.data;
  },

  create: async (event: Partial<Event>) => {
    const response = await api.post<Event>('/events', event);
    return response.data;
  },

  update: async (id: string, event: Partial<Event>) => {
    const response = await api.put<Event>(`/events/${id}`, event);
    return response.data;
  },

  delete: async (id: string) => {
    await api.delete(`/events/${id}`);
  },
};
