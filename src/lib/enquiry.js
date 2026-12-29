/**
 * Contact enquiries: the fields, limits and checks shared by the contact form (browser)
 * and the interim enquiry store (server, src/app/api/enquiries/route.js), so both accept
 * exactly the same enquiries.
 *
 * The form follows docs/bbew-contact.html: what the enquiry is about, an optional name,
 * an email address and a phone number (separate fields; at least one is needed so the
 * team can reply) and the message.
 */

/** Sign-ups from the coming soon page's "Get launch updates" form (launchService). */
export const LAUNCH_REQUEST_TYPE = 'Launch updates';

/** The contact form's three starting points, in the design's order, then launch sign-ups. */
export const REQUEST_TYPES = ['Quote request', 'Product or order help', 'General enquiry', LAUNCH_REQUEST_TYPE];

/** Used when the visitor sends without choosing a starting point. */
export const DEFAULT_REQUEST_TYPE = 'General enquiry';

export const ENQUIRY_FIELDS = ['requestType', 'name', 'email', 'phone', 'message'];

/** Column names for the enquiry list and its Excel download, in display order. */
export const ENQUIRY_COLUMNS = [
  { key: 'receivedAt', label: 'Received' },
  { key: 'requestType', label: 'Request type' },
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'phone', label: 'Phone' },
  { key: 'message', label: 'Message' },
];

export const ENQUIRY_MAX_LENGTH = {
  name: 150,
  email: 254,
  phone: 30,
  message: 3000,
};

export const MESSAGE_MIN_LENGTH = 5;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Shown when neither an email address nor a phone number is given. */
export const NO_CONTACT_ERROR = 'Enter an email address or a phone number so we can get back to you.';

/** Is this an email address? */
export function isEmail(value) {
  return EMAIL_PATTERN.test(value);
}

/** 7 to 16 digits, ignoring spaces, dashes, brackets and a leading +. */
export function isPhone(value) {
  if (!/^[\d\s()+-]+$/.test(value)) return false;
  const digits = value.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 16;
}

/**
 * Trimmed copy of an enquiry with only the known fields. Anything that is not a string
 * becomes ''. An empty name is left out.
 *
 * @param {Record<string, unknown>} input
 */
export function normaliseEnquiry(input) {
  const text = (name) => (typeof input?.[name] === 'string' ? input[name].trim() : '');
  const enquiry = {
    requestType: text('requestType') || DEFAULT_REQUEST_TYPE,
    name: text('name'),
    email: text('email'),
    phone: text('phone'),
    message: text('message'),
  };
  for (const optional of ['name', 'email', 'phone']) {
    if (!enquiry[optional]) delete enquiry[optional];
  }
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

  if (!REQUEST_TYPES.includes(values.requestType)) errors.requestType = 'Choose what you need help with.';

  if (!values.email && !values.phone) errors.email = NO_CONTACT_ERROR;
  if (values.email && !isEmail(values.email)) errors.email = 'Enter a valid email address, like name@company.co.uk.';
  if (values.phone && !isPhone(values.phone)) errors.phone = 'Enter a valid phone number, like 0121 472 1095.';

  if (values.message.length < MESSAGE_MIN_LENGTH) errors.message = 'Please add a little detail so our team can help.';

  for (const [name, max] of Object.entries(ENQUIRY_MAX_LENGTH)) {
    if (!errors[name] && (values[name]?.length ?? 0) > max) errors[name] = `Use ${max} characters or fewer.`;
  }
  return errors;
}

/**
 * An enquiry from the store in the current shape, so the list and the download show older
 * enquiries too: those from the first contact form (first and last name, business name)
 * and those that had one "email or phone" field (`replyTo`), split by what it holds.
 *
 * @param {Record<string, string>} record
 */
export function toCurrentEnquiry(record) {
  const { id, receivedAt, requestType, message } = record;
  if (record.replyTo !== undefined) {
    const email = isEmail(record.replyTo);
    return {
      id,
      receivedAt,
      requestType,
      name: record.name,
      email: email ? record.replyTo : undefined,
      phone: email ? undefined : record.replyTo,
      message,
    };
  }
  if (record.firstName !== undefined || record.lastName !== undefined) {
    const name = [record.firstName, record.lastName].filter(Boolean).join(' ');
    return {
      id,
      receivedAt,
      requestType,
      name: record.businessName ? `${name} (${record.businessName})` : name,
      email: record.email,
      phone: record.phone,
      message,
    };
  }
  return record;
}
