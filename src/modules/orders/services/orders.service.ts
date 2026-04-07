import { api } from '@/lib/axios';

export type Order = {
  id: string;
  status: string;
};

export const fetchOrders = async (): Promise<Order[]> => {
  const { data } = await api.get<{ items: Order[] }>('/orders');
  return data.items ?? [];
};

export const createOrder = async (payload: {
  reference?: string;
}): Promise<Order> => {
  const { data } = await api.post<Order>('/orders', payload);
  return data;
};
