'use client';

import { useEffect, useCallback, useRef } from 'react';

interface TurnstileWidgetProps {
  onSuccess: (token: string) => void;
  onError?: (error: string) => void;
  onExpire?: () => void;
  theme?: 'light' | 'dark' | 'auto';
  appearance?: 'always' | 'execute' | 'interaction-only';
  size?: 'normal' | 'compact' | 'flexible';
  action?: string;
  cData?: string;
  siteKey?: string;
}

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: string | HTMLElement,
        options: TurnstileRenderOptions
      ) => string;
      reset: (widgetId: string) => void;
      remove: (widgetId: string) => void;
      getResponse: (widgetId: string) => string | undefined;
    };
    onTurnstileLoad?: () => void;
  }
}

interface TurnstileRenderOptions {
  sitekey: string;
  callback: (token: string) => void;
  errorcallback?: (error: string) => void;
  expiredcallback?: () => void;
  theme?: 'light' | 'dark' | 'auto';
  appearance?: 'always' | 'execute' | 'interaction-only';
  size?: 'normal' | 'compact' | 'flexible';
  action?: string;
  cData?: string;
  language?: string;
}

// Load Turnstile script
function loadTurnstileScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.turnstile) {
      resolve();
      return;
    }

    // Check if script is already loading
    const existingScript = document.querySelector(
      'script[src="https://challenges.cloudflare.com/turnstile/v0/api.js"]'
    );

    if (existingScript) {
      // Wait for it to load
      const checkLoaded = () => {
        if (window.turnstile) {
          resolve();
        } else {
          setTimeout(checkLoaded, 100);
        }
      };
      checkLoaded();
      return;
    }

    // Create and append script
    const script = document.createElement('script');
    script.src =
      'https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onTurnstileLoad';
    script.async = true;
    script.defer = true;

    window.onTurnstileLoad = () => {
      resolve();
    };

    script.onerror = () => {
      reject(new Error('Failed to load Turnstile script'));
    };

    document.head.appendChild(script);
  });
}

export default function TurnstileWidget({
  onSuccess,
  onError,
  onExpire,
  theme = 'light',
  appearance = 'managed',
  size = 'normal',
  action,
  cData,
  siteKey,
}: TurnstileWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  // Get site key from props or environment
  const actualSiteKey = siteKey || process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  const renderWidget = useCallback(async () => {
    if (!actualSiteKey) {
      console.warn('Turnstile site key not configured');
      return;
    }

    try {
      await loadTurnstileScript();

      if (!containerRef.current || !window.turnstile) return;

      // Clear previous widget if exists
      if (widgetIdRef.current) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }

      // Render new widget
      const options: TurnstileRenderOptions = {
        sitekey: actualSiteKey,
        callback: (token: string) => {
          onSuccess(token);
        },
        errorcallback: (error: string) => {
          onError?.(error);
        },
        expiredcallback: () => {
          onExpire?.();
          // Auto reset when expired
          if (widgetIdRef.current && window.turnstile) {
            window.turnstile.reset(widgetIdRef.current);
          }
        },
        theme,
        appearance,
        size,
        action,
        cData,
        language: 'en',
      };

      widgetIdRef.current = window.turnstile.render(containerRef.current, options);
    } catch (error) {
      console.error('Failed to render Turnstile widget:', error);
      onError?.('Failed to load Turnstile');
    }
  }, [actualSiteKey, onSuccess, onError, onExpire, theme, appearance, size, action, cData]);

  useEffect(() => {
    renderWidget();

    return () => {
      // Cleanup widget on unmount
      if (widgetIdRef.current && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // Ignore cleanup errors
        }
      }
    };
  }, [renderWidget]);

  // Reset widget method (can be called externally via ref)
  const reset = useCallback(() => {
    if (widgetIdRef.current && window.turnstile) {
      window.turnstile.reset(widgetIdRef.current);
    }
  }, []);

  // Get response method
  const getResponse = useCallback(() => {
    if (widgetIdRef.current && window.turnstile) {
      return window.turnstile.getResponse(widgetIdRef.current);
    }
    return undefined;
  }, []);

  return (
    <div
      ref={containerRef}
      className="turnstile-widget"
      data-sitekey={actualSiteKey}
    />
  );
}

// Export a simpler hook-based version for easier integration
export function useTurnstile() {
  const tokenRef = useRef<string | null>(null);

  const handleSuccess = useCallback((token: string) => {
    tokenRef.current = token;
  }, []);

  const getToken = useCallback(() => tokenRef.current, []);

  const resetToken = useCallback(() => {
    tokenRef.current = null;
  }, []);

  return {
    handleSuccess,
    getToken,
    resetToken,
  };
}