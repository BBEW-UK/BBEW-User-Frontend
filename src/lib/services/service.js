import { ApiNotAvailableError } from '@/lib/api/errors';
import { IS_MOCK } from '@/lib/config';

/**
 * Chooses a module's implementation for the configured mode (ADR 0006).
 *
 * Live mode: modules whose backend API does not exist yet throw ApiNotAvailableError,
 * which screens render as an explanatory state. When a module's API ships, add a `live`
 * implementation (calling apiRequest) and pass it here.
 *
 * Services are the only place screens get business data from (docs/architecture.md).
 *
 * @template T
 * @param {{ module: string, phase: string, mock: T, live?: T }} options
 * @returns {T}
 */
export function defineService({ module, phase, mock, live }) {
  if (IS_MOCK) return mock;
  if (live) return live;
  return new Proxy(
    {},
    {
      get: () => async () => {
        throw new ApiNotAvailableError({ module, phase });
      },
    },
  );
}

/** Deep copy so callers cannot mutate mock data by accident. */
export const clone = (value) => structuredClone(value);

/** `{ data, meta }` from apiRequest(…, { withMeta: true }) → `{ items, nextCursor }`. */
export function toPage({ data, meta }) {
  return { items: data ?? [], nextCursor: meta?.nextCursor ?? null };
}
