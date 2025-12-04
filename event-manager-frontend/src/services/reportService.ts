import api from '@/lib/api';

export interface EventReportDTO {
  eventId: string;
  eventName: string;
  categoryName: string;
  startDate: string;
  endDate: string;
  totalRegistrations: number;
  checkedInCount: number;
  organizerName: string;
  locationName: string;
}

export interface ParticipantReportDTO {
  participantId: string;
  participantName: string;
  participantEmail: string;
  participantPhone: string;
  ticketType: string;
  registrationStatus: string;
  registeredAt: string;
  checkedInAt?: string;
  certificateIssued: boolean;
}

export interface PopularEventDTO {
  eventId: string;
  eventName: string;
  categoryName: string;
  registrationCount: number;
  checkedInCount: number;
  averageRating: number;
  status: string;
}

export interface OrganizerReportDTO {
  organizerId: string;
  organizerName: string;
  organizerEmail: string;
  organization: string;
  totalEvents: number;
  completedEvents: number;
  totalParticipants: number;
}

export const reportService = {
  getEventsByPeriod: async (startDate: string, endDate: string, categoryId?: string) => {
    const params = new URLSearchParams({
      startDate,
      endDate,
      ...(categoryId && { categoryId }),
    });
    const response = await api.get<EventReportDTO[]>(`/reports/events-by-period?${params}`);
    return response.data;
  },

  getParticipantsByEvent: async (eventId: string) => {
    const response = await api.get<ParticipantReportDTO[]>(`/reports/participants-by-event/${eventId}`);
    return response.data;
  },

  getMostPopularEvents: async (limit: number = 10) => {
    const response = await api.get<PopularEventDTO[]>(`/reports/popular-events?limit=${limit}`);
    return response.data;
  },

  getOrganizerReport: async () => {
    const response = await api.get<OrganizerReportDTO[]>('/reports/organizers');
    return response.data;
  },
};
