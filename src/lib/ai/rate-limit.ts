export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  retryAfterSeconds: number;
}

const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 20;

// In-memory sliding window store for single-instance / local deployments
const memoryStore = new Map<string, number[]>();

function checkMemoryRateLimit(identifier: string): RateLimitResult {
  const now = Date.now();
  const cutoff = now - WINDOW_MS;
  const timestamps = (memoryStore.get(identifier) ?? []).filter(
    (ts) => ts > cutoff
  );

  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    const oldest = timestamps[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + WINDOW_MS - now) / 1000)
    );
    memoryStore.set(identifier, timestamps);
    return {
      allowed: false,
      limit: MAX_REQUESTS_PER_WINDOW,
      remaining: 0,
      retryAfterSeconds,
    };
  }

  timestamps.push(now);
  memoryStore.set(identifier, timestamps);

  // Opportunistic cleanup to keep memory bounded
  if (memoryStore.size > 1000) {
    for (const [key, list] of memoryStore.entries()) {
      if (list.every((ts) => ts <= cutoff)) {
        memoryStore.delete(key);
      }
    }
  }

  return {
    allowed: true,
    limit: MAX_REQUESTS_PER_WINDOW,
    remaining: Math.max(0, MAX_REQUESTS_PER_WINDOW - timestamps.length),
    retryAfterSeconds: 0,
  };
}

/**
 * Deployment-compatible rate limiter: uses Upstash Redis REST when configured
 * for distributed serverless environments, and falls back to an in-memory
 * sliding-window limiter otherwise.
 */
export async function checkRateLimit(
  identifier: string
): Promise<RateLimitResult> {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (!redisUrl || !redisToken) {
    return checkMemoryRateLimit(identifier);
  }

  const windowBucket = Math.floor(Date.now() / WINDOW_MS);
  const key = `ask_rahul_ai:rl:${identifier}:${windowBucket}`;

  try {
    const res = await fetch(`${redisUrl}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${redisToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", key],
        ["EXPIRE", key, Math.ceil(WINDOW_MS / 1000)],
      ]),
      signal: AbortSignal.timeout(3000),
    });

    if (!res.ok) {
      return checkMemoryRateLimit(identifier);
    }

    const data = (await res.json()) as Array<{ result?: number }>;
    const count = Number(data?.[0]?.result ?? 1);
    const allowed = count <= MAX_REQUESTS_PER_WINDOW;

    return {
      allowed,
      limit: MAX_REQUESTS_PER_WINDOW,
      remaining: Math.max(0, MAX_REQUESTS_PER_WINDOW - count),
      retryAfterSeconds: allowed ? 0 : Math.ceil(WINDOW_MS / 1000),
    };
  } catch {
    return checkMemoryRateLimit(identifier);
  }
}
