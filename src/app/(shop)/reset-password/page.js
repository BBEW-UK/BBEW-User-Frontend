import { AuthView } from '@/features/auth/AuthView';

export const metadata = { title: 'Reset password' };

export default function ResetPasswordPage() {
  return <AuthView initialMode="reset" />;
}
