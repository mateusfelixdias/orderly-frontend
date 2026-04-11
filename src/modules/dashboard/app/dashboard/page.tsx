'use client';

import { Header } from '@/components/layout/header';
import { Skeleton } from '@/components/ui/skeleton';
import { useOrders } from '@/modules/orders/hooks/use-orders';
import { StatsCards } from '../../components/stats-cards';
import { RecentOrders } from '../../components/recent-orders';

export default function DashboardPage() {
  const { data: orders, isPending, isError } = useOrders();

  return (
    <>
      <Header title="Dashboard" />

      <div className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-6">
        {isPending && (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-24 rounded-lg" />
              ))}
            </div>
            <Skeleton className="h-64 rounded-lg" />
          </div>
        )}

        {isError && (
          <p className="text-sm text-destructive">
            Não foi possível carregar os dados.
          </p>
        )}

        {orders && (
          <>
            <StatsCards orders={orders} />
            <RecentOrders orders={orders} />
          </>
        )}
      </div>
    </>
  );
}
