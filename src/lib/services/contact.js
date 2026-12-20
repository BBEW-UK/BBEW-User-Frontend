import { localRequest } from '@/lib/api/local';

import { defineService } from './service';

/**
 * Contact enquiries: the contact page's "Place an order or make an enquiry" form.
 *
 * The backend has no endpoint for this yet (docs/api-integration.md, backend request #4).
 * Until it does, enquiries go to this site's own interim store (POST /api/enquiries) in
 * both modes, so real enquiries are kept and the owner can read and download them at
 * /customer-enquiry. When the backend endpoint ships, give `live` an apiRequest call
 * and remove the interim store (docs/api-integration.md lists the steps).
 */
const interim = {
  /**
   * @param {{ firstName: string, lastName: string, businessName?: string, phone: string,
   *   email: string, requestType: string, message: string }} enquiry
   */
  async sendEnquiry(enquiry) {
    return localRequest('/api/enquiries', { method: 'POST', body: enquiry });
  },
};

export const contactService = defineService({
  module: 'contact enquiries',
  phase: 'request #4',
  mock: interim,
  live: interim,
});
