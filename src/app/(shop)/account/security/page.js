import { redirect } from 'next/navigation';

/** The security settings live under Profile & Security (screen 071). */
export default function SecurityPage() {
  redirect('/account/profile');
}
