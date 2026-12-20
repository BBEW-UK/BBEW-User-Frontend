import { randomUUID } from 'node:crypto';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';

/**
 * Interim enquiry store (server only). Until the backend builds contact enquiries
 * (docs/api-integration.md, backend request #4), each enquiry from the contact form is
 * kept in one JSON file on this site's server.
 *
 * The file holds customers' personal details: it lives outside `public/`, is ignored
 * by git, and is only read by the password-protected /customer-enquiry page. It needs a
 * host with a lasting disk (a VPS, or a container with a volume); on serverless hosts
 * the file is lost between requests. Set ENQUIRY_STORE_FILE to choose where it goes.
 */

// The store is data, not code: the turbopackIgnore comments below keep the build from
// bundling the whole project to trace it.
const STORE_FILE = process.env.ENQUIRY_STORE_FILE || path.join(process.cwd(), '.data', 'enquiries.json');

// One write at a time, so two enquiries arriving together don't overwrite each other.
let queue = Promise.resolve();

/** @returns {Promise<Array<Record<string, string>>>} */
async function readAll() {
  try {
    const list = JSON.parse(await readFile(/* turbopackIgnore: true */ STORE_FILE, 'utf8'));
    return Array.isArray(list) ? list : [];
  } catch (error) {
    if (error?.code === 'ENOENT') return [];
    throw error;
  }
}

/**
 * Adds an enquiry that has already passed validateEnquiry, stamped with an id and the
 * time it arrived.
 *
 * @param {Record<string, string>} enquiry
 */
export function addEnquiry(enquiry) {
  const record = { id: randomUUID(), receivedAt: new Date().toISOString(), ...enquiry };
  const run = queue.then(async () => {
    const list = await readAll();
    list.push(record);
    await mkdir(/* turbopackIgnore: true */ path.dirname(STORE_FILE), { recursive: true });
    // Write a copy, then swap it in, so a crash mid-write never leaves half a file.
    const temp = `${STORE_FILE}.tmp`;
    await writeFile(/* turbopackIgnore: true */ temp, JSON.stringify(list, null, 2), 'utf8');
    await rename(/* turbopackIgnore: true */ temp, STORE_FILE);
    return record;
  });
  queue = run.catch(() => {});
  return run;
}

/** Every enquiry, newest first. */
export async function listEnquiries() {
  await queue;
  const list = await readAll();
  return list.toSorted((a, b) => String(b.receivedAt).localeCompare(String(a.receivedAt)));
}
