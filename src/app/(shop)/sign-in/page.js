import { AuthView } from '@/features/auth/AuthView';

export const metadata = { title: 'Sign in' };

export default function SignInPage() {
  return <AuthView initialMode="signin" />;
}
