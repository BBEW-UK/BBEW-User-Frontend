import { AuthView } from '@/features/auth/AuthView';

export const metadata = { title: 'Create account' };

export default function RegisterPage() {
  return <AuthView initialMode="register" />;
}
