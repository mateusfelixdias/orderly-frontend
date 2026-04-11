import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { OrderStatus } from '@/lib/types';
import { fetchOrders } from '../services/orders.service';
import { useOrders } from './use-orders';

jest.mock('../services/orders.service');

function createWrapper(client: QueryClient) {
  return function Wrapper({ children }: { children: ReactNode }) {
    return (
      <QueryClientProvider client={client}>{children}</QueryClientProvider>
    );
  };
}

const mockOrder = {
  id: 'o-1',
  status: OrderStatus.PENDING,
  customerName: 'João Silva',
  customerPhone: '11999999999',
  customerAddress: 'Rua Exemplo, 123',
  tenantId: 't-1',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

describe('useOrders', () => {
  it('loads orders via TanStack Query', async () => {
    jest.mocked(fetchOrders).mockResolvedValue([mockOrder]);

    const client = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    const { result } = renderHook(() => useOrders(), {
      wrapper: createWrapper(client),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual([mockOrder]);
  });
});
