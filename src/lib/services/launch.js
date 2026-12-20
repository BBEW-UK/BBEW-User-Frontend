import { delay } from '@/lib/mock/delay';

import { defineService } from './service';

/**
 * Launch updates: the coming soon page's "Get Launch Updates" email sign-up.
 *
 * The backend has no endpoint for this yet (docs/api-integration.md, backend request #1;
 * consent wording is open question #4), so live mode throws ApiNotAvailableError and the
 * form says sign-ups are not open yet. Mock mode accepts any valid address.
 */
export const launchService = defineService({
  module: 'launch updates',
  phase: 'request #1',
  mock: {
    /** @param {{ email: string }} input */
    async subscribe({ email }) {
      await delay();
      return { email, subscribed: true };
    },
  },
});
