import { render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { OrderStatus } from '@/lib/types';
import { OrderCard } from './order-card';

function wrapper({ children }: { children: ReactNode }) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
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

describe('OrderCard', () => {
  it('renders order fields', () => {
    render(<OrderCard order={mockOrder} />, { wrapper });

    expect(screen.getByTestId('order-card')).toBeInTheDocument();
    expect(screen.getByText('João Silva')).toBeInTheDocument();
    expect(screen.getByText('Pendente')).toBeInTheDocument();
  });
});
