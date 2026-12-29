import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import { DownloadIcon } from '@/components/icons';
import { ENQUIRY_COLUMNS, isPhone, toCurrentEnquiry } from '@/lib/enquiry';
import { formatDateTime } from '@/lib/format';
import { checkAdminAuth } from '@/lib/server/adminAuth';
import { listEnquiries } from '@/lib/server/enquiryStore';

/**
 * Customer enquiries (interim, password protected): everything sent through the
 * contact form and the launch updates sign-up, newest first, with a download as an
 * Excel file. It stands in for the admin's enquiry screen until the backend builds
 * contact enquiries (backend request #4); remove it then. There is no design for it:
 * it uses the site's tokens and a plain table.
 */
export function CustomerEnquiriesView() {
  return (
    <main className="mx-auto max-w-screen-2xl px-page-x py-8 lg:px-page-x-lg lg:py-12">
      <h1 className="font-sans text-h3">Customer enquiries</h1>
      <p className="mt-1 max-w-180 text-small font-text text-muted">
        Enquiries from the contact form and launch update sign-ups, newest first. This page is temporary: it will be
        replaced by the admin system when online enquiries are built.
      </p>

      <Suspense fallback={<p className="mt-8 text-small font-text text-muted">Loading enquiries…</p>}>
        <EnquiryList />
      </Suspense>
    </main>
  );
}

async function EnquiryList() {
  // The proxy already asked for the password; check again so this list never relies on it.
  if (checkAdminAuth((await headers()).get('authorization')) !== 'ok') notFound();
  const enquiries = (await listEnquiries()).map(toCurrentEnquiry);
  const count = enquiries.length;

  return (
    <>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-body font-text" role="status">
          {count === 0 ? 'No enquiries yet.' : `${count} ${count === 1 ? 'enquiry' : 'enquiries'}`}
        </p>
        {count > 0 && (
          <a
            href="/customer-enquiry/download"
            download
            className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-button text-on-primary transition-colors duration-150 ease-brand hover:bg-primary-hover"
          >
            <DownloadIcon className="size-5" />
            Download Excel
          </a>
        )}
      </div>

      {count > 0 && (
        <div className="relative mt-4 overflow-x-auto rounded-lg border border-border bg-surface shadow-card">
          <table className="w-full min-w-240 border-collapse text-left text-small font-text">
            <thead className="bg-panel">
              <tr>
                {ENQUIRY_COLUMNS.map((column) => (
                  <th key={column.key} scope="col" className="px-3 py-2.5 text-h6 whitespace-nowrap">
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {enquiries.map((enquiry) => (
                <tr key={enquiry.id} className="border-t border-border align-top">
                  <td className="px-3 py-2.5 whitespace-nowrap tabular-nums">{formatDateTime(enquiry.receivedAt)}</td>
                  <td className="px-3 py-2.5 whitespace-nowrap">{enquiry.requestType}</td>
                  <td className="px-3 py-2.5">{enquiry.name || '—'}</td>
                  <td className="px-3 py-2.5 whitespace-nowrap">
                    <ContactLink href={enquiry.email && `mailto:${enquiry.email}`} value={enquiry.email} />
                  </td>
                  <td className="px-3 py-2.5 whitespace-nowrap">
                    <ContactLink href={phoneHref(enquiry.phone)} value={enquiry.phone} />
                  </td>
                  <td className="min-w-80 px-3 py-2.5 whitespace-pre-wrap">{enquiry.message}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

/** A phone number as a tel: link target, or null when it isn't one. */
function phoneHref(value) {
  return value && isPhone(value) ? `tel:${value.replace(/[^\d+]/g, '')}` : null;
}

/** An email address or phone number as a link, or a dash when there isn't one. */
function ContactLink({ href, value }) {
  if (!value) return '—';
  if (!href) return value;
  return (
    <a href={href} className="underline-offset-2 hover:underline">
      {value}
    </a>
  );
}
