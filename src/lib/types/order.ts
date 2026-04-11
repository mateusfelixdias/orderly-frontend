export enum OrderStatus {
  PENDING = 'PENDING',
  PREPARING = 'PREPARING',
  ON_DELIVERY = 'ON_DELIVERY',
  DONE = 'DONE',
}

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  [OrderStatus.PENDING]: 'Pendente',
  [OrderStatus.PREPARING]: 'Preparando',
  [OrderStatus.ON_DELIVERY]: 'Em entrega',
  [OrderStatus.DONE]: 'Concluído',
};

export const ORDER_STATUS_ORDER: OrderStatus[] = [
  OrderStatus.PENDING,
  OrderStatus.PREPARING,
  OrderStatus.ON_DELIVERY,
  OrderStatus.DONE,
];

export type Order = {
  id: string;
  status: OrderStatus;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  tenantId: string;
  createdAt: string;
  updatedAt: string;
};
