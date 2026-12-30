import { AccountShell } from '@/components/layout/AccountShell';

export default function TradePortalLayout({ children }) {
  return <AccountShell mode="trade">{children}</AccountShell>;
}
