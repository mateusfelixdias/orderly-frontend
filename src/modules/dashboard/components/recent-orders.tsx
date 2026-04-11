'use client';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Order, OrderStatus } from '@/lib/types';
import { ORDER_STATUS_LABELS } from '@/lib/types';

const STATUS_VARIANT: Record<
  OrderStatus,
  'default' | 'warning' | 'success' | 'secondary'
> = {
  PENDING: 'default',
  PREPARING: 'warning',
  ON_DELIVERY: 'secondary',
  DONE: 'success',
};

type RecentOrdersProps = {
  orders: Order[];
};

export function RecentOrders({ orders }: RecentOrdersProps) {
  const recent = orders.slice(0, 8);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pedidos recentes</CardTitle>
      </CardHeader>
      <CardContent>
        {recent.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted-foreground">
            Nenhum pedido ainda
          </p>
        ) : (
          <div className="space-y-3">
            {recent.map((order) => (
              <div
                key={order.id}
                className="flex items-center justify-between rounded-md border border-border px-3 py-2.5"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium truncate">
                    {order.customerName}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {order.customerAddress}
                  </p>
                </div>
                <Badge
                  variant={STATUS_VARIANT[order.status]}
                  className="ml-3 shrink-0"
                >
                  {ORDER_STATUS_LABELS[order.status]}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
