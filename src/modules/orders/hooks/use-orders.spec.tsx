import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactNode } from 'react';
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

describe('useOrders', () => {
  it('loads orders via TanStack Query', async () => {
    jest
      .mocked(fetchOrders)
      .mockResolvedValue([{ id: 'o-1', status: 'PENDING' }]);

    const client = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    const { result } = renderHook(() => useOrders(), {
      wrapper: createWrapper(client),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual([{ id: 'o-1', status: 'PENDING' }]);
  });
});
