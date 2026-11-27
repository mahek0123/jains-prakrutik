// Sliding window in-memory rate limiter

interface RateLimitRecord {
  timestamps: number[];
}

declare global {
  var __RATE_LIMITS__: Map<string, RateLimitRecord> | undefined;
}

function getStore(): Map<string, RateLimitRecord> {
  if (!globalThis.__RATE_LIMITS__) {
    globalThis.__RATE_LIMITS__ = new Map();
  }
  return globalThis.__RATE_LIMITS__;
}

/**
 * Check if an action is within allowed rate limit.
 * @param key unique identifier (e.g. "order:127.0.0.1" or "coupon:127.0.0.1")
 * @param limit maximum allowed requests within window
 * @param windowMs time window in milliseconds
 * @returns { allowed: boolean, remaining: number, retryAfterSeconds: number }
 */
export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number
): { allowed: boolean; remaining: number; retryAfterSeconds: number } {
  const store = getStore();
  const now = Date.now();
  const windowStart = now - windowMs;

  let record = store.get(key);
  if (!record) {
    record = { timestamps: [] };
    store.set(key, record);
  }

  // Filter timestamps within window
  record.timestamps = record.timestamps.filter((ts) => ts > windowStart);

  if (record.timestamps.length >= limit) {
    const oldest = record.timestamps[0];
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
    };
  }

  record.timestamps.push(now);

  // Periodic cleanup if store exceeds 5,000 keys
  if (store.size > 5000) {
    for (const [k, rec] of store.entries()) {
      rec.timestamps = rec.timestamps.filter((ts) => ts > now - 3600000);
      if (rec.timestamps.length === 0) store.delete(k);
    }
  }

  return {
    allowed: true,
    remaining: limit - record.timestamps.length,
    retryAfterSeconds: 0,
  };
}
