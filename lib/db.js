import { Pool } from '@neondatabase/serverless';

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  console.error('DATABASE_URL is not set');
}

const pool = new Pool({ connectionString });

export async function query(text, params = [], _retriesLeft = 2) {
  try {
    const result = await pool.query(text, params);
    return result;
  } catch (error) {
    if (_retriesLeft > 0) {
      console.error('Database query error, retrying:', error.message);
      await new Promise((r) => setTimeout(r, 400));
      return query(text, params, _retriesLeft - 1);
    }
    console.error('Database query error (giving up after retries):', error);
    return { rows: [] };
  }
}

// ---------------------------------------------------------------
// Cached reads: for public pages that show the same data to everyone.
// Same result as query(), but the answer is remembered for a while
// so the database is not woken up on every page view.
// ---------------------------------------------------------------
const CACHE_MAX_ENTRIES = 500;
const cache = new Map(); // key -> { expires, rows, rowCount }
const inFlight = new Map(); // key -> Promise

export async function cachedQuery(text, params = [], ttlSeconds = 300) {
  const key = text + '|' + JSON.stringify(params);
  const now = Date.now();

  const hit = cache.get(key);
  if (hit && hit.expires > now) {
    return { rows: structuredClone(hit.rows), rowCount: hit.rowCount };
  }

  // If the same query is already running, wait for it instead of starting another.
  if (inFlight.has(key)) {
    const shared = await inFlight.get(key);
    return { rows: structuredClone(shared.rows), rowCount: shared.rowCount };
  }

  const promise = query(text, params).finally(() => inFlight.delete(key));
  inFlight.set(key, promise);
  const result = await promise;

  // Only remember real answers (a failed query returns no rows, so it is not stored).
  if (result && Array.isArray(result.rows) && result.rows.length > 0) {
    if (cache.size >= CACHE_MAX_ENTRIES) {
      cache.delete(cache.keys().next().value);
    }
    cache.set(key, {
      expires: now + ttlSeconds * 1000,
      rows: structuredClone(result.rows),
      rowCount: result.rowCount,
    });
  }
  return { rows: result.rows, rowCount: result.rowCount };
}
