import { AuthView } from '@/features/auth/AuthView';

export const metadata = { title: 'Forgot password' };

export default function ForgotPasswordPage() {
  return <AuthView initialMode="forgot" />;
}
