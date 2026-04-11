export type PasswordStrength = {
  label: string;
  score: number;
  color: string;
};

export function getPasswordStrength(password: string): PasswordStrength {
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 1) return { label: 'Fraca', score: 1, color: 'bg-destructive' };
  if (score === 2) return { label: 'Razoável', score: 2, color: 'bg-warning' };
  if (score === 3)
    return { label: 'Boa', score: 3, color: 'bg-accent-foreground' };
  return { label: 'Forte', score: 4, color: 'bg-success' };
}
