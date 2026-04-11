'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Plus, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useCreateOrder } from '../hooks/use-orders';
import {
  createOrderSchema,
  type CreateOrderFormData,
} from '../schemas/create-order.schema';

export function CreateOrderDialog() {
  const [open, setOpen] = useState(false);
  const { mutate, isPending } = useCreateOrder();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateOrderFormData>({
    resolver: zodResolver(createOrderSchema),
  });

  const onSubmit = (data: CreateOrderFormData) => {
    mutate(data, {
      onSuccess: () => {
        setOpen(false);
        reset();
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm">
          <Plus className="h-4 w-4" />
          Novo pedido
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Novo pedido</DialogTitle>
          <DialogDescription>
            Preencha os dados do cliente para criar um novo pedido.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="customerName">Nome do cliente</Label>
            <Input
              id="customerName"
              placeholder="João da Silva"
              {...register('customerName')}
            />
            {errors.customerName && (
              <p className="text-xs text-destructive">
                {errors.customerName.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="customerPhone">Telefone</Label>
            <Input
              id="customerPhone"
              placeholder="(11) 99999-9999"
              {...register('customerPhone')}
            />
            {errors.customerPhone && (
              <p className="text-xs text-destructive">
                {errors.customerPhone.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="customerAddress">Endereço</Label>
            <Input
              id="customerAddress"
              placeholder="Rua Exemplo, 123 — Bairro"
              {...register('customerAddress')}
            />
            {errors.customerAddress && (
              <p className="text-xs text-destructive">
                {errors.customerAddress.message}
              </p>
            )}
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setOpen(false)}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending && <Loader2 className="animate-spin" />}
              Criar pedido
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
