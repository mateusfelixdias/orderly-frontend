import { render, screen } from '@testing-library/react';
import { OrderCard } from './order-card';

describe('OrderCard', () => {
  it('renders order fields', () => {
    render(<OrderCard order={{ id: 'o-1', status: 'PENDING' }} />);

    expect(screen.getByTestId('order-card')).toBeInTheDocument();
    expect(screen.getByText('o-1')).toBeInTheDocument();
    expect(screen.getByText('PENDING')).toBeInTheDocument();
  });
});
