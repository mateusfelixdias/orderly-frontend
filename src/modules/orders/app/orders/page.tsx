'use client';

import { Header } from '@/components/layout/header';
import { Skeleton } from '@/components/ui/skeleton';
import { useOrders } from '../../hooks/use-orders';
import { KanbanBoard } from '../../components/kanban-board';
import { CreateOrderDialog } from '../../components/create-order-dialog';

export default function OrdersPage() {
  const { data: orders, isPending, isError } = useOrders();

  return (
    <>
      <Header title="Pedidos" />

      <div className="flex items-center justify-between border-b border-border px-4 py-3 lg:px-6">
        <p className="text-sm text-muted-foreground">
          {orders
            ? `${orders.length} pedido${orders.length !== 1 ? 's' : ''}`
            : 'Carregando…'}
        </p>
        <CreateOrderDialog />
      </div>

      {isPending && (
        <div className="flex gap-4 p-4 lg:p-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex min-w-[280px] flex-1 flex-col gap-3">
              <Skeleton className="h-10 w-full rounded-lg" />
              <Skeleton className="h-28 w-full rounded-lg" />
              <Skeleton className="h-28 w-full rounded-lg" />
            </div>
          ))}
        </div>
      )}

      {isError && (
        <div className="flex flex-1 items-center justify-center">
          <p className="text-sm text-destructive">
            Não foi possível carregar os pedidos.
          </p>
        </div>
      )}

      {orders && (
        <div className="flex-1 overflow-hidden">
          <KanbanBoard orders={orders} />
        </div>
      )}
    </>
  );
}
