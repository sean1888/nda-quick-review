/**
 * Rate Limiting Utility
 *
 * Simple in-memory rate limiting for API endpoints.
 * For production with distributed systems, use Redis-based rate limiting.
 */

interface RateLimitRecord {
  count: number;
  firstRequest: number;
}

// In-memory store (resets on server restart)
const rateLimitStore = new Map<string, RateLimitRecord>();

// Cleanup old entries every 10 minutes
setInterval(() => {
  const now = Date.now();
  for (const [key, record] of rateLimitStore.entries()) {
    // Remove entries older than 1 hour
    if (now - record.firstRequest > 3600000) {
      rateLimitStore.delete(key);
    }
  }
}, 600000);

/**
 * Rate limit configuration
 */
export interface RateLimitConfig {
  /** Maximum requests allowed in the window */
  maxRequests: number;
  /** Window duration in milliseconds */
  windowMs: number;
  /** Identifier type: 'ip' for IP-based, 'user' for user-based */
  type: 'ip' | 'user';
  /** Custom key prefix for grouping */
  keyPrefix?: string;
}

/**
 * Result of rate limit check
 */
export interface RateLimitResult {
  success: boolean;
  remaining: number;
  resetAt: number;
  retryAfter?: number;
}

/**
 * Get client IP from request headers
 * Handles various proxy configurations
 */
export function getClientIp(request: Request): string {
  // Check various headers that may contain the real IP
  const headers = request.headers;

  // Vercel / common proxy headers
  const forwardedFor = headers.get('x-forwarded-for');
  if (forwardedFor) {
    // x-forwarded-for may contain multiple IPs, use the first one
    return forwardedFor.split(',')[0].trim();
  }

  // Other common headers
  const realIp = headers.get('x-real-ip');
  if (realIp) {
    return realIp;
  }

  // Cloudflare
  const cfIp = headers.get('cf-connecting-ip');
  if (cfIp) {
    return cfIp;
  }

  // Fallback (should not happen in production)
  return 'unknown';
}

/**
 * Check rate limit for a given identifier
 *
 * @param identifier - IP address or user ID
 * @param config - Rate limit configuration
 * @returns Rate limit result
 */
export function checkRateLimit(
  identifier: string,
  config: RateLimitConfig
): RateLimitResult {
  const key = `${config.keyPrefix || 'rate'}:${identifier}`;
  const now = Date.now();

  const record = rateLimitStore.get(key);

  // No existing record or expired window
  if (!record || now - record.firstRequest > config.windowMs) {
    rateLimitStore.set(key, {
      count: 1,
      firstRequest: now,
    });

    return {
      success: true,
      remaining: config.maxRequests - 1,
      resetAt: now + config.windowMs,
    };
  }

  // Within window, check count
  if (record.count >= config.maxRequests) {
    const retryAfter = Math.ceil((record.firstRequest + config.windowMs - now) / 1000);

    return {
      success: false,
      remaining: 0,
      resetAt: record.firstRequest + config.windowMs,
      retryAfter,
    };
  }

  // Increment count
  record.count++;
  rateLimitStore.set(key, record);

  return {
    success: true,
    remaining: config.maxRequests - record.count,
    resetAt: record.firstRequest + config.windowMs,
  };
}

/**
 * Apply rate limit to request
 *
 * @param request - The incoming request
 * @param userId - Optional user ID for user-based limiting
 * @param config - Rate limit configuration
 * @returns Rate limit result or error response
 */
export function applyRateLimit(
  request: Request,
  userId?: string,
  config: RateLimitConfig
): { result: RateLimitResult; identifier: string } {
  const identifier = config.type === 'user' && userId
    ? userId
    : getClientIp(request);

  const result = checkRateLimit(identifier, config);

  return { result, identifier };
}

/**
 * Create rate limit error response
 */
export function rateLimitErrorResponse(retryAfter?: number): Response {
  const headers = new Headers();
  if (retryAfter) {
    headers.set('Retry-After', String(retryAfter));
  }
  headers.set('X-RateLimit-Limit', 'exceeded');

  return new Response(
    JSON.stringify({
      error: 'Too many requests. Please try again later.',
      retryAfter,
    }),
    {
      status: 429,
      headers,
    }
  );
}

/**
 * Preset rate limit configurations
 */
export const RATE_LIMITS = {
  // Registration: 5 per hour per IP
  REGISTER: {
    maxRequests: 5,
    windowMs: 3600000, // 1 hour
    type: 'ip' as const,
    keyPrefix: 'register',
  },

  // Login: 10 per 15 minutes per IP
  LOGIN: {
    maxRequests: 10,
    windowMs: 900000, // 15 minutes
    type: 'ip' as const,
    keyPrefix: 'login',
  },

  // Analyze: 10 per hour per user (or 3 per hour for free tier)
  ANALYZE_USER: {
    maxRequests: 10,
    windowMs: 3600000, // 1 hour
    type: 'user' as const,
    keyPrefix: 'analyze',
  },

  ANALYZE_IP: {
    maxRequests: 5,
    windowMs: 3600000, // 1 hour
    type: 'ip' as const,
    keyPrefix: 'analyze',
  },

  // Payment checkout: 10 per hour per user
  CHECKOUT: {
    maxRequests: 10,
    windowMs: 3600000, // 1 hour
    type: 'user' as const,
    keyPrefix: 'checkout',
  },

  // Subscribe: 3 per hour per IP
  SUBSCRIBE: {
    maxRequests: 3,
    windowMs: 3600000, // 1 hour
    type: 'ip' as const,
    keyPrefix: 'subscribe',
  },
};