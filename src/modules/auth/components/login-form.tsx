'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { useLogin } from '../hooks/use-auth';
import { loginSchema, type LoginFormData } from '../schemas/login.schema';
import { PasswordField } from './password-field';

export function LoginForm() {
  const { mutate, isPending, error } = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: LoginFormData) => {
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

      <div className="space-y-1.5">
        <Label htmlFor="login-email">Email</Label>

        <Input
          id="login-email"
          type="email"
          placeholder="seu@email.com"
          autoComplete="email"
          aria-describedby={errors.email ? 'login-email-error' : undefined}
          aria-invalid={!!errors.email}
          {...register('email')}
        />

        {errors.email && (
          <p
            id="login-email-error"
            className="flex items-center gap-1 text-xs text-destructive"
            role="alert"
          >
            <AlertCircle className="size-3 shrink-0" />
            {errors.email.message}
          </p>
        )}
      </div>

      <PasswordField
        id="login-password"
        label="Senha"
        labelAccessory={
          <Link
            href="/forgot-password"
            className="shrink-0 text-xs text-muted-foreground transition-colors hover:text-primary"
          >
            Esqueceu a senha?
          </Link>
        }
        placeholder="••••••••"
        autoComplete="current-password"
        error={errors.password?.message}
        errorId="login-password-error"
        {...register('password')}
      />

      <Button
        aria-label="Entrar"
        title="Entrar"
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
          'Entrar'
        )}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        Não tem conta?{' '}
        <Link href="/register" className="text-primary hover:underline">
          Criar conta
        </Link>
      </p>
    </form>
  );
}
