import { z } from 'zod';

export const createOrderSchema = z.object({
  customerName: z
    .string()
    .min(2, 'Mínimo de 2 caracteres')
    .max(200, 'Máximo de 200 caracteres'),
  customerPhone: z
    .string()
    .min(8, 'Mínimo de 8 caracteres')
    .max(30, 'Máximo de 30 caracteres'),
  customerAddress: z
    .string()
    .min(5, 'Mínimo de 5 caracteres')
    .max(500, 'Máximo de 500 caracteres'),
});

export type CreateOrderFormData = z.infer<typeof createOrderSchema>;
