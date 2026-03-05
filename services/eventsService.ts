import { api } from './api';

export const eventsService = {
  getEvents: async () => (await api.get('/events')).data,
  registerEvent: async (id: string) => (await api.post(`/events/${id}/register`)).data
};
