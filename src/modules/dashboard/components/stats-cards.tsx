'use client';

import { ClipboardList, ChefHat, Truck, CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import type { Order } from '@/lib/types';
import { OrderStatus } from '@/lib/types';

type StatsCardsProps = {
  orders: Order[];
};

export function StatsCards({ orders }: StatsCardsProps) {
  const counts = {
    [OrderStatus.PENDING]: 0,
    [OrderStatus.PREPARING]: 0,
    [OrderStatus.ON_DELIVERY]: 0,
    [OrderStatus.DONE]: 0,
  };

  orders.forEach((o) => {
    if (counts[o.status] !== undefined) counts[o.status]++;
  });

  const stats = [
    {
      label: 'Pendentes',
      value: counts.PENDING,
      icon: ClipboardList,
      color: 'text-primary',
      bg: 'bg-primary/10',
    },
    {
      label: 'Preparando',
      value: counts.PREPARING,
      icon: ChefHat,
      color: 'text-warning',
      bg: 'bg-warning/10',
    },
    {
      label: 'Em entrega',
      value: counts.ON_DELIVERY,
      icon: Truck,
      color: 'text-muted-foreground',
      bg: 'bg-muted',
    },
    {
      label: 'Concluídos',
      value: counts.DONE,
      icon: CheckCircle2,
      color: 'text-success',
      bg: 'bg-success/10',
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label}>
          <CardContent className="flex items-center gap-4 p-5">
            <div className={`rounded-lg p-2.5 ${stat.bg}`}>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </div>
            <div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
