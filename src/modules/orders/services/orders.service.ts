import { api } from '@/lib/axios';
import type { Order, OrderStatus } from '@/lib/types';

export type CreateOrderPayload = {
  customerName: string;
  customerPhone: string;
  customerAddress: string;
};

export async function fetchOrders(): Promise<Order[]> {
  const { data } = await api.get<{ items: Order[] }>('/orders');
  return data.items ?? [];
}

export async function fetchOrder(id: string): Promise<Order> {
  const { data } = await api.get<Order>(`/orders/${id}`);
  return data;
}

export async function createOrder(payload: CreateOrderPayload): Promise<Order> {
  const { data } = await api.post<Order>('/orders', payload);
  return data;
}

export async function updateOrderStatus(
  id: string,
  status: OrderStatus,
): Promise<Order> {
  const { data } = await api.patch<Order>(`/orders/${id}`, { status });
  return data;
}
