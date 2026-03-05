import { api } from './api';

export const sportsService = {
  getSports: async () => (await api.get('/sports')).data,
  getSportById: async (id: string) => (await api.get(`/sports/${id}`)).data
};
