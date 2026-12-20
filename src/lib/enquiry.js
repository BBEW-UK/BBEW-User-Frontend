import { PHONE } from '@/lib/site';

/**
 * Contact enquiries: the fields, limits and checks shared by the contact form (browser)
 * and the interim enquiry store (server, src/app/api/enquiries/route.js), so both accept
 * exactly the same enquiries.
 */

/** "Order request" is the draft's; the others were agreed with the owner. */
export const REQUEST_TYPES = ['Order request', 'Product enquiry', 'Trade account', 'Other'];

export const ENQUIRY_FIELDS = ['firstName', 'lastName', 'businessName', 'phone', 'email', 'requestType', 'message'];

/** Column names for the enquiry list and its Excel download, in display order. */
export const ENQUIRY_COLUMNS = [
  { key: 'receivedAt', label: 'Received' },
  { key: 'firstName', label: 'First name' },
  { key: 'lastName', label: 'Last name' },
  { key: 'businessName', label: 'Business name' },
  { key: 'phone', label: 'Phone' },
  { key: 'email', label: 'Email' },
  { key: 'requestType', label: 'Request type' },
  { key: 'message', label: 'Message' },
];

export const ENQUIRY_MAX_LENGTH = {
  firstName: 100,
  lastName: 100,
  businessName: 150,
  phone: 20,
  email: 254,
  message: 2000,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** UK numbers: 0 or +44, then 9 or 10 digits, ignoring spaces, dashes and brackets. */
const PHONE_PATTERN = /^(?:\+44|0)\d{9,10}$/;

/**
 * Trimmed copy of an enquiry with only the known fields. Anything that is not a string
 * becomes ''. An empty business name is left out.
 *
 * @param {Record<string, unknown>} input
 */
export function normaliseEnquiry(input) {
  const text = (name) => (typeof input?.[name] === 'string' ? input[name].trim() : '');
  const enquiry = {
    firstName: text('firstName'),
    lastName: text('lastName'),
    businessName: text('businessName'),
    phone: text('phone'),
    email: text('email'),
    requestType: text('requestType'),
    message: text('message'),
  };
  if (!enquiry.businessName) delete enquiry.businessName;
  return enquiry;
}

/**
 * Field errors for an enquiry, keyed by field name; empty when it can be sent.
 *
 * @param {Record<string, unknown>} input
 * @returns {Record<string, string>}
 */
export function validateEnquiry(input) {
  const values = normaliseEnquiry(input);
  const errors = {};

  if (!values.firstName) errors.firstName = 'Enter your first name.';
  if (!values.lastName) errors.lastName = 'Enter your last name.';

  const phone = values.phone.replace(/[\s()-]/g, '');
  if (!phone) errors.phone = 'Enter your phone number.';
  else if (!PHONE_PATTERN.test(phone)) errors.phone = `Enter a UK phone number, like ${PHONE.display}.`;

  if (!values.email) errors.email = 'Enter your email address.';
  else if (!EMAIL_PATTERN.test(values.email)) errors.email = 'Enter an email address like name@example.com.';

  if (!REQUEST_TYPES.includes(values.requestType)) errors.requestType = 'Choose a request type.';
  if (!values.message) errors.message = 'Tell us what you need.';

  for (const [name, max] of Object.entries(ENQUIRY_MAX_LENGTH)) {
    if (!errors[name] && (values[name]?.length ?? 0) > max) errors[name] = `Use ${max} characters or fewer.`;
  }
  return errors;
}
