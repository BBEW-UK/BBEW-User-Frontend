import { AccountShell } from '@/components/layout/AccountShell';

export default function AccountLayout({ children }) {
  return <AccountShell mode="personal">{children}</AccountShell>;
}
