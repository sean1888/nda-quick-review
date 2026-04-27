/**
 * Sentry Error Monitoring Configuration
 *
 * Using @sentry/browser instead of @sentry/nextjs
 * because Next.js 16 is not yet supported by @sentry/nextjs.
 *
 * Documentation: https://docs.sentry.io/platforms/javascript/
 */

import * as Sentry from '@sentry/browser';

const SENTRY_DSN = process.env.NEXT_PUBLIC_SENTRY_DSN;

// Initialize Sentry only if DSN is configured
export function initSentry() {
  if (!SENTRY_DSN) {
    console.warn('Sentry DSN not configured, error monitoring disabled');
    return;
  }

  Sentry.init({
    dsn: SENTRY_DSN,

    // Adjust sample rate in production
    tracesSampleRate: process.env.NODE_ENV === 'production' ? 0.1 : 1.0,

    // Set environment
    environment: process.env.NODE_ENV || 'development',

    // Configure which errors to ignore
    ignoreErrors: [
      // Ignore common browser errors
      'NetworkError',
      'Network request failed',
      'Failed to fetch',

      // Ignore Next.js specific errors
      'NEXT_NOT_FOUND',

      // Ignore random errors that are not actionable
      'Non-Error promise rejection captured',
    ],
  });
}

// Export Sentry instance for direct use
export { Sentry };

/**
 * Capture exception manually
 */
export function captureException(error: Error, context?: Record<string, unknown>) {
  if (SENTRY_DSN) {
    Sentry.captureException(error, { extra: context });
  }
}

/**
 * Capture message manually
 */
export function captureMessage(message: string, level: 'info' | 'warning' | 'error' = 'info') {
  if (SENTRY_DSN) {
    Sentry.captureMessage(message, level);
  }
}

/**
 * Add user context to Sentry
 */
export function setUserContext(user: { id: string; email: string; name?: string }) {
  if (SENTRY_DSN) {
    Sentry.setUser(user);
  }
}

/**
 * Clear user context from Sentry
 */
export function clearUserContext() {
  if (SENTRY_DSN) {
    Sentry.setUser(null);
  }
}

/**
 * Add breadcrumb for debugging
 */
export function addBreadcrumb(
  category: string,
  message: string,
  level: 'info' | 'warning' | 'error' = 'info',
  data?: Record<string, unknown>
) {
  if (SENTRY_DSN) {
    Sentry.addBreadcrumb({
      category,
      message,
      level,
      data,
    });
  }
}