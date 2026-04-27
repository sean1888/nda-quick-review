'use client';

import { useEffect } from 'react';
import { captureException } from '@/lib/sentry';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/**
 * Global Error Boundary for Next.js App Router
 *
 * This component catches unexpected errors in the application
 * and displays a friendly error page to users.
 */
export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log error to Sentry
    captureException(error, {
      digest: error.digest,
      component: 'GlobalErrorBoundary',
    });

    // Also log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error('Application error:', error);
    }
  }, [error]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-xl shadow-sm p-8 text-center">
          {/* Error icon */}
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-red-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>

          {/* Error message */}
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Something went wrong
          </h2>

          <p className="text-gray-600 mb-6">
            We encountered an unexpected error. Our team has been notified
            and is working to fix this issue.
          </p>

          {/* Error details (development only) */}
          {process.env.NODE_ENV === 'development' && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-red-700 font-mono">
                {error.message}
              </p>
              {error.digest && (
                <p className="text-xs text-red-500 mt-2">
                  Error ID: {error.digest}
                </p>
              )}
            </div>
          )}

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={reset}
              className="flex-1 py-3 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
            >
              Try Again
            </button>
            <a
              href="/"
              className="flex-1 py-3 px-4 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium text-center"
            >
              Go to Home
            </a>
          </div>

          {/* Support link */}
          <p className="mt-6 text-sm text-gray-500">
            If this problem persists, please contact us at
            <a
              href="mailto:support@ndaquickreview.com"
              className="text-blue-600 hover:underline ml-1"
            >
              support@ndaquickreview.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}