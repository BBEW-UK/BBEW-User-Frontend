import { localRequest } from '@/lib/api/local';
import { LAUNCH_REQUEST_TYPE } from '@/lib/enquiry';

import { defineService } from './service';

/**
 * Launch updates: the coming soon page's "Get launch updates" email sign-up.
 *
 * The backend has no endpoint for this yet (docs/api-integration.md, backend request #1).
 * Until it does, sign-ups join the interim enquiry store in both modes, like contact
 * enquiries (contactService), with their own request type. The message records the
 * consent: the form only sends once its box is ticked.
 */
const interim = {
  /** @param {{ email: string }} input */
  async subscribe({ email }) {
    return localRequest('/api/enquiries', {
      method: 'POST',
      body: {
        requestType: LAUNCH_REQUEST_TYPE,
        email,
        message: 'Signed up for launch updates and agreed to receive them by email.',
      },
    });
  },
};

export const launchService = defineService({
  module: 'launch updates',
  phase: 'request #1',
  mock: interim,
  live: interim,
});
