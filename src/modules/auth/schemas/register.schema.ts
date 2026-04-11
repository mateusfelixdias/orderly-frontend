import { z } from 'zod';

export const registerSchema = z.object({
  name: z.string().min(2, 'Mínimo de 2 caracteres').max(120),
  email: z.string().email('Email inválido'),
  password: z.string().min(8, 'Mínimo de 8 caracteres').max(256),
  tenantName: z.string().min(2, 'Mínimo de 2 caracteres').max(120),
  tenantSlug: z
    .string()
    .min(2, 'Mínimo de 2 caracteres')
    .max(64)
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      'Apenas letras minúsculas, números e hífens',
    ),
});

export type RegisterFormData = z.infer<typeof registerSchema>;
