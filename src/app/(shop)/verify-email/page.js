import { AuthView } from '@/features/auth/AuthView';

export const metadata = { title: 'Verify email' };

export default function VerifyEmailPage() {
  return <AuthView initialMode="verify" />;
}
