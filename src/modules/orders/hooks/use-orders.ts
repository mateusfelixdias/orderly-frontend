'use client';

import { useMutation, useQuery } from '@tanstack/react-query';
import { createOrder, fetchOrders } from '../services/orders.service';

export const queriesKeys = {
  listOrders: 'orders' as const,
} as const;

export const useOrders = () => {
  return useQuery({
    queryKey: [queriesKeys.listOrders],
    queryFn: fetchOrders,
  });
};

export const useCreateOrder = () => {
  return useMutation({
    mutationFn: createOrder,
  });
};
