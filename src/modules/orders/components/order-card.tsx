import type { Order } from '../services/orders.service';

type OrderCardProps = {
  order: Order;
};

export function OrderCard({ order }: OrderCardProps) {
  return (
    <article data-testid="order-card">
      <span>{order.id}</span>
      <span>{order.status}</span>
    </article>
  );
}
