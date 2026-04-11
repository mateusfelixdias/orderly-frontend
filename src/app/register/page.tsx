import onlyIcon from '@/assets/logo/only_icon_without_background.png';
import { Card, CardContent } from '@/components/ui/card';
import { RegisterForm } from '@/modules/auth/components/register-form';
import Image from 'next/image';

export const metadata = {
  title: 'Criar conta — Orderly',
};

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center">
          <Image src={onlyIcon} alt="Orderly" width={80} height={80} priority />
          <div className="flex flex-col items-center text-center gap-1">
            <h1 className="text-3xl font-bold tracking-tight">Criar conta</h1>
            <p className="text-sm text-muted-foreground">
              Crie sua empresa e comece a aproveitar o sistema.
            </p>
          </div>
        </div>

        <Card className="shadow-sm">
          <CardContent className="p-4 sm:p-8">
            <RegisterForm />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
