import { api } from './api';

export const storeService = {
  getProducts: async () => (await api.get('/products')).data,
  getProductById: async (id: string) => (await api.get(`/products/${id}`)).data,
  createOrder: async (payload: unknown) => (await api.post('/orders', payload)).data
};
