'use client';

import { useMemo } from 'react';
import type { Order, OrderStatus } from '@/lib/types';
import { ORDER_STATUS_ORDER } from '@/lib/types';
import { KanbanColumn } from './kanban-column';

type KanbanBoardProps = {
  orders: Order[];
};

export function KanbanBoard({ orders }: KanbanBoardProps) {
  const columns = useMemo(() => {
    const map = new Map<OrderStatus, Order[]>();
    ORDER_STATUS_ORDER.forEach((s) => map.set(s, []));

    orders.forEach((order) => {
      const list = map.get(order.status);
      if (list) list.push(order);
    });

    return ORDER_STATUS_ORDER.map((status) => ({
      status,
      orders: map.get(status) ?? [],
    }));
  }, [orders]);

  return (
    <div className="flex gap-4 overflow-x-auto p-4 pb-6 lg:p-6 scrollbar-thin">
      {columns.map((col) => (
        <KanbanColumn
          key={col.status}
          status={col.status}
          orders={col.orders}
        />
      ))}
    </div>
  );
}
