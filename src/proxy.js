import { NextResponse } from 'next/server';

import { adminAuthFailure, checkAdminAuth, PRIVATE_HEADERS } from '@/lib/server/adminAuth';

/**
 * Asks for the enquiry password before /customer-enquiry and its download (the browser
 * shows its own sign-in box). The page and the download route check again themselves,
 * so nothing relies on this file alone.
 */
export function proxy(request) {
  const result = checkAdminAuth(request.headers.get('authorization'));
  if (result !== 'ok') return adminAuthFailure(result);

  const response = NextResponse.next();
  for (const [name, value] of Object.entries(PRIVATE_HEADERS)) response.headers.set(name, value);
  return response;
}

export const config = {
  matcher: ['/customer-enquiry/:path*'],
};
