'use client';

import type { Order, OrderStatus } from '@/lib/types';
import { ORDER_STATUS_LABELS } from '@/lib/types';
import { OrderCard } from './order-card';

const STATUS_DOT_COLOR: Record<OrderStatus, string> = {
  PENDING: 'bg-primary',
  PREPARING: 'bg-warning',
  ON_DELIVERY: 'bg-muted-foreground',
  DONE: 'bg-success',
};

type KanbanColumnProps = {
  status: OrderStatus;
  orders: Order[];
};

export function KanbanColumn({ status, orders }: KanbanColumnProps) {
  return (
    <div className="flex min-w-[280px] flex-1 flex-col rounded-lg border border-border bg-background">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <div className={`h-2 w-2 rounded-full ${STATUS_DOT_COLOR[status]}`} />
        <h2 className="text-sm font-semibold">{ORDER_STATUS_LABELS[status]}</h2>
        <span className="ml-auto rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
          {orders.length}
        </span>
      </div>

      <div className="flex-1 space-y-2.5 overflow-y-auto p-3 scrollbar-thin">
        {orders.length === 0 && (
          <p className="py-8 text-center text-xs text-muted-foreground">
            Nenhum pedido
          </p>
        )}
        {orders.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
      </div>
    </div>
  );
}
