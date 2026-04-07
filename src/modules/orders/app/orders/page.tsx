'use client';

import { OrderCard } from '../../components/order-card';
import { useOrders } from '../../hooks/use-orders';

export default function OrdersPage() {
  const { data, isPending, isError } = useOrders();

  if (isPending) {
    return <p>Carregando pedidos…</p>;
  }

  if (isError) {
    return <p>Não foi possível carregar os pedidos.</p>;
  }

  return (
    <main>
      <h1>Pedidos</h1>
      <ul>
        {data?.map((order) => (
          <li key={order.id}>
            <OrderCard order={order} />
          </li>
        ))}
      </ul>
    </main>
  );
}
