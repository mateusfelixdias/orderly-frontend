'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toSlug } from '@/modules/auth/utils/to-slug';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useCallback, type ChangeEvent } from 'react';
import { useForm } from 'react-hook-form';
import { useRegister } from '../hooks/use-auth';
import {
  registerSchema,
  type RegisterFormData,
} from '../schemas/register.schema';
import { PasswordField } from './password-field';

export function RegisterForm() {
  const { mutate, isPending, error } = useRegister();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<RegisterFormData>({
    defaultValues: {
      tenantSlug: '',
      tenantName: '',
      name: '',
      email: '',
      password: '',
    },
    resolver: zodResolver(registerSchema),
  });

  const passwordValue = watch('password') ?? '';
  const slugValue = watch('tenantSlug') ?? '';

  const handleTenantNameChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const slug = toSlug(event.target.value);
      setValue('tenantSlug', slug, {
        shouldValidate: slug.length > 0,
      });
    },
    [setValue],
  );

  const onSubmit = (data: RegisterFormData) => {
    mutate(data);
  };

  const apiError =
    error && 'response' in error
      ? (error as { response?: { data?: { message?: string } } }).response?.data
          ?.message
      : undefined;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {apiError && (
        <div className="flex items-center gap-2 rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          <AlertCircle className="size-4 shrink-0" />
          {apiError}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="reg-name">Nome</Label>
          <Input
            id="reg-name"
            placeholder="Seu nome"
            autoComplete="name"
            aria-describedby={errors.name ? 'reg-name-error' : undefined}
            aria-invalid={!!errors.name}
            {...register('name')}
          />
          {errors.name && (
            <p
              id="reg-name-error"
              className="flex items-center gap-1 text-xs text-destructive"
              role="alert"
            >
              <AlertCircle className="size-3 shrink-0" />
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="reg-email">Email</Label>
          <Input
            id="reg-email"
            type="email"
            placeholder="seu@email.com"
            autoComplete="email"
            aria-describedby={errors.email ? 'reg-email-error' : undefined}
            aria-invalid={!!errors.email}
            {...register('email')}
          />
          {errors.email && (
            <p
              id="reg-email-error"
              className="flex items-center gap-1 text-xs text-destructive"
              role="alert"
            >
              <AlertCircle className="size-3 shrink-0" />
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <PasswordField
        id="reg-password"
        label="Senha"
        placeholder="Mínimo 8 caracteres"
        autoComplete="new-password"
        error={errors.password?.message}
        errorId="reg-password-error"
        passwordValue={passwordValue}
        {...register('password')}
      />

      <div className="grid grid-cols-1 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="reg-tenantName">Nome da empresa</Label>
          <Input
            id="reg-tenantName"
            placeholder="Minha Empresa"
            aria-describedby={
              errors.tenantName ? 'reg-tenantName-error' : undefined
            }
            aria-invalid={!!errors.tenantName}
            {...register('tenantName', {
              onChange: handleTenantNameChange,
            })}
          />
          {errors.tenantName && (
            <p
              id="reg-tenantName-error"
              className="flex items-center gap-1 text-xs text-destructive"
              role="alert"
            >
              <AlertCircle className="size-3 shrink-0" />
              {errors.tenantName.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="reg-tenantSlug">Slug</Label>
          <Input
            id="reg-tenantSlug"
            placeholder="minha-empresa"
            aria-describedby={
              [
                errors.tenantSlug ? 'reg-tenantSlug-error' : '',
                'reg-slug-preview',
              ]
                .filter(Boolean)
                .join(' ') || undefined
            }
            aria-invalid={!!errors.tenantSlug}
            {...register('tenantSlug')}
          />
          <p id="reg-slug-preview" className="text-xs text-muted-foreground">
            orderly.com.br/
            <span className="text-accent-foreground">
              {slugValue || 'minha-empresa'}
            </span>
          </p>
          {errors.tenantSlug && (
            <p
              id="reg-tenantSlug-error"
              className="flex items-center gap-1 text-xs text-destructive"
              role="alert"
            >
              <AlertCircle className="size-3 shrink-0" />
              {errors.tenantSlug.message}
            </p>
          )}
        </div>
      </div>

      <Button
        aria-label="Criar conta"
        title="Criar conta"
        type="submit"
        className="w-full"
        disabled={isPending}
        aria-busy={isPending}
      >
        {isPending ? (
          <>
            <Loader2 className="animate-spin" />
            Aguarde...
          </>
        ) : (
          'Criar conta'
        )}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        Já tem conta?{' '}
        <Link href="/login" className="text-primary hover:underline">
          Entrar
        </Link>
      </p>
    </form>
  );
}
