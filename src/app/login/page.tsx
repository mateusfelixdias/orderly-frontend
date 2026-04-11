import onlyIcon from '@/assets/logo/only_icon_without_background.png';
import { Card, CardContent } from '@/components/ui/card';
import { LoginForm } from '@/modules/auth/components/login-form';
import Image from 'next/image';

export const metadata = {
  title: 'Login — Orderly',
};

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm space-y-8">
        <div className="flex flex-col items-center">
          <Image src={onlyIcon} alt="Orderly" width={80} height={80} priority />
          <div className="flex flex-col items-center gap-1">
            <h1 className="text-3xl font-bold tracking-tight">Bem-vindo</h1>
            <p className="text-sm text-muted-foreground">
              Entre na sua conta para continuar!
            </p>
          </div>
        </div>

        <Card className="shadow-sm">
          <CardContent className="p-4 sm:p-8">
            <LoginForm />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
