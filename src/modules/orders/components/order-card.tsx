'use client';

import { MapPin, Phone, Clock, ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { Order, OrderStatus } from '@/lib/types';
import { ORDER_STATUS_LABELS, ORDER_STATUS_ORDER } from '@/lib/types';
import { cn } from '@/lib/utils';
import { useUpdateOrderStatus } from '../hooks/use-orders';

const STATUS_VARIANT: Record<
  OrderStatus,
  'default' | 'warning' | 'success' | 'secondary'
> = {
  PENDING: 'default',
  PREPARING: 'warning',
  ON_DELIVERY: 'secondary',
  DONE: 'success',
};

type OrderCardProps = {
  order: Order;
};

export function OrderCard({ order }: OrderCardProps) {
  const { mutate, isPending } = useUpdateOrderStatus();

  const currentIndex = ORDER_STATUS_ORDER.indexOf(order.status);
  const nextStatus =
    currentIndex < ORDER_STATUS_ORDER.length - 1
      ? ORDER_STATUS_ORDER[currentIndex + 1]
      : null;

  const handleAdvance = () => {
    if (nextStatus) {
      mutate({ id: order.id, status: nextStatus });
    }
  };

  const createdAt = new Date(order.createdAt);
  const timeStr = createdAt.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });
  const dateStr = createdAt.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
  });

  const shortAddress =
    order.customerAddress.length > 40
      ? order.customerAddress.slice(0, 40) + '…'
      : order.customerAddress;

  return (
    <article
      data-testid="order-card"
      className={cn(
        'group rounded-lg border border-border bg-card p-3.5 transition-all hover:border-border/80 hover:shadow-md hover:shadow-black/20',
        isPending && 'opacity-60 pointer-events-none',
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-sm font-semibold leading-tight truncate">
          {order.customerName}
        </h3>
        <Badge variant={STATUS_VARIANT[order.status]} className="shrink-0">
          {ORDER_STATUS_LABELS[order.status]}
        </Badge>
      </div>

      <div className="mt-2.5 space-y-1.5">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Phone className="h-3 w-3 shrink-0" />
          <span>{order.customerPhone}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <MapPin className="h-3 w-3 shrink-0" />
          <span className="truncate" title={order.customerAddress}>
            {shortAddress}
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Clock className="h-3 w-3 shrink-0" />
          <span>
            {dateStr} às {timeStr}
          </span>
        </div>
      </div>

      {nextStatus && (
        <button
          onClick={handleAdvance}
          disabled={isPending}
          className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-md bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/20 disabled:opacity-50 cursor-pointer"
        >
          {ORDER_STATUS_LABELS[nextStatus]}
          <ChevronRight className="h-3 w-3" />
        </button>
      )}
    </article>
  );
}
