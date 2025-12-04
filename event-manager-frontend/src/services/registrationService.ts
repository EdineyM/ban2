import api from '@/lib/api';
import { Registration } from '@/types';

export const registrationService = {
  getAll: async () => {
    const response = await api.get<Registration[]>('/registrations');
    return response.data;
  },

  getById: async (id: string) => {
    const response = await api.get<Registration>(`/registrations/${id}`);
    return response.data;
  },

  getByEvent: async (eventId: string) => {
    const response = await api.get<Registration[]>(`/registrations/event/${eventId}`);
    return response.data;
  },

  register: async (registration: Partial<Registration>) => {
    const response = await api.post<Registration>('/registrations/register', registration);
    return response.data;
  },

  checkIn: async (qrCode: string) => {
    const response = await api.post<Registration>('/registrations/checkin', { qrCode });
    return response.data;
  },

  issueCertificate: async (id: string, certificateUrl: string) => {
    const response = await api.post<Registration>(
      `/registrations/${id}/certificate`,
      { certificateUrl }
    );
    return response.data;
  },

  update: async (id: string, registration: Partial<Registration>) => {
    const response = await api.put<Registration>(`/registrations/${id}`, registration);
    return response.data;
  },

  delete: async (id: string) => {
    await api.delete(`/registrations/${id}`);
  },
};
