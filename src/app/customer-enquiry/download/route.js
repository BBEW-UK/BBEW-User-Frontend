import { ENQUIRY_COLUMNS } from '@/lib/enquiry';
import { adminAuthFailure, checkAdminAuth, PRIVATE_HEADERS } from '@/lib/server/adminAuth';
import { listEnquiries } from '@/lib/server/enquiryStore';
import { buildXlsx } from '@/lib/server/xlsx';

/** GET /customer-enquiry/download: every enquiry as an Excel file. Password protected. */

const WIDTHS = { receivedAt: 17, firstName: 16, lastName: 16, businessName: 24, phone: 16, email: 30, requestType: 17, message: 70 };

const fileDate = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }); // 2026-12-19

export async function GET(request) {
  const auth = checkAdminAuth(request.headers.get('authorization'));
  if (auth !== 'ok') return adminAuthFailure(auth);

  const enquiries = await listEnquiries();
  const file = buildXlsx({
    sheetName: 'Enquiries',
    columns: ENQUIRY_COLUMNS.map(({ key, label }) => ({
      header: label,
      width: WIDTHS[key],
      kind: key === 'receivedAt' ? 'date' : key === 'message' ? 'wrap' : 'text',
    })),
    rows: enquiries.map((enquiry) => ENQUIRY_COLUMNS.map(({ key }) => enquiry[key])),
  });

  return new Response(file, {
    headers: {
      ...PRIVATE_HEADERS,
      'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'Content-Disposition': `attachment; filename="bbew-enquiries-${fileDate.format(new Date())}.xlsx"`,
      'Content-Length': String(file.length),
    },
  });
}
