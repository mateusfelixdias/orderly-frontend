'use client';

import { useMemo, useState, type ComponentProps, type ReactNode } from 'react';
import { AlertCircle, Eye, EyeOff } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { getPasswordStrength } from '@/modules/auth/utils/password-strength';

export type PasswordFieldProps = Omit<
  ComponentProps<typeof Input>,
  'id' | 'type'
> & {
  id: string;
  label: ReactNode;
  labelAccessory?: ReactNode;
  error?: string;
  errorId: string;
  /** When set and non-empty, shows strength meter (registration). */
  passwordValue?: string;
};

export function PasswordField({
  id,
  label,
  labelAccessory,
  error,
  errorId,
  passwordValue,
  className,
  ...inputProps
}: PasswordFieldProps) {
  const [showPassword, setShowPassword] = useState(false);
  const strengthId = `${id}-strength`;

  const strength = useMemo(() => {
    if (passwordValue === undefined || passwordValue.length === 0) return null;
    return getPasswordStrength(passwordValue);
  }, [passwordValue]);

  const describedBy =
    [error ? errorId : '', strength ? strengthId : '']
      .filter(Boolean)
      .join(' ') || undefined;

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <Label htmlFor={id}>{label}</Label>
        {labelAccessory}
      </div>

      <div className="relative">
        <Input
          {...inputProps}
          id={id}
          type={showPassword ? 'text' : 'password'}
          className={cn('pr-12', className)}
          aria-describedby={describedBy}
          aria-invalid={!!error}
        />
        <button
          type="button"
          onClick={() => setShowPassword((value) => !value)}
          className="absolute right-1 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground"
          aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
        >
          {showPassword ? (
            <EyeOff className="size-4" />
          ) : (
            <Eye className="size-4" />
          )}
        </button>
      </div>

      {strength && (
        <div id={strengthId} className="space-y-1">
          <div className="flex gap-1">
            {[1, 2, 3, 4].map((level) => (
              <div
                key={level}
                className={cn(
                  'h-1 flex-1 rounded-full transition-colors duration-200',
                  level <= strength.score ? strength.color : 'bg-border',
                )}
              />
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            Força: {strength.label}
          </p>
        </div>
      )}

      {error && (
        <p
          id={errorId}
          className="flex items-center gap-1 text-xs text-destructive"
          role="alert"
        >
          <AlertCircle className="size-3 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}
