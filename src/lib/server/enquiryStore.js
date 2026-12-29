import { randomUUID } from 'node:crypto';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';

import { Redis } from '@upstash/redis';

/**
 * Interim enquiry store (server only). Until the backend builds contact enquiries
 * (docs/api-integration.md, backend request #4), enquiries from the contact form are
 * kept in one of two places:
 *
 * - An Upstash Redis database, when its address and token are set. Serverless hosts
 *   such as Vercel need this: they have no lasting disk.
 * - Otherwise one JSON file on this site's server (local development, a VPS, or a
 *   container with a volume). ENQUIRY_STORE_FILE chooses where it goes.
 *
 * Both hold customers' personal details, and are only read by the password-protected
 * /customer-enquiry page. The file lives outside `public/` and is ignored by git.
 */

// Vercel's Upstash integration adds these with its STORAGE_ prefix, so Redis.fromEnv()
// would not find them.
const REDIS_URL = process.env.STORAGE_KV_REST_API_URL;
const REDIS_TOKEN = process.env.STORAGE_KV_REST_API_TOKEN;
// A hash of enquiries by id, so a retried save never adds the same enquiry twice.
const REDIS_KEY = 'bbew:enquiries';

const redis =
  REDIS_URL && REDIS_TOKEN
    ? new Redis({
        url: REDIS_URL,
        token: REDIS_TOKEN,
        enableTelemetry: false,
        // Must be a function: with a plain signal the SDK reports a timeout as success.
        signal: () => AbortSignal.timeout(8000),
      })
    : null;

// The store is data, not code: the turbopackIgnore comments below keep the build from
// bundling the whole project to trace it.
const STORE_FILE = process.env.ENQUIRY_STORE_FILE || path.join(process.cwd(), '.data', 'enquiries.json');

// One write at a time, so two enquiries arriving together don't overwrite each other.
let queue = Promise.resolve();

/** @returns {Promise<Array<Record<string, string>>>} */
async function readAll() {
  if (redis) return redis.hvals(REDIS_KEY);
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
  if (redis) return redis.hset(REDIS_KEY, { [record.id]: record }).then(() => record);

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
