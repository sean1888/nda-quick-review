/**
 * Cloudflare Turnstile Server-side Verification
 *
 * Turnstile is Cloudflare's smart CAPTCHA alternative.
 * API Documentation: https://developers.cloudflare.com/turnstile/
 */

interface TurnstileVerifyResponse {
  success: boolean;
  challenge_ts?: string;
  hostname?: string;
  error_codes?: string[];
  action?: string;
  cdata?: string;
}

/**
 * Verify Turnstile token server-side
 *
 * @param token - The token returned by the Turnstile widget
 * @param ip - Optional user IP address for additional verification
 * @returns Verification result
 */
export async function verifyTurnstileToken(
  token: string,
  ip?: string
): Promise<TurnstileVerifyResponse> {
  const secretKey = process.env.TURNSTILE_SECRET_KEY;

  if (!secretKey) {
    console.warn('TURNSTILE_SECRET_KEY environment variable is not set');
    // In development, allow bypass
    if (process.env.NODE_ENV === 'development') {
      return { success: true };
    }
    return { success: false, error_codes: ['missing-secret-key'] };
  }

  // Prepare verification request
  const formData = new URLSearchParams();
  formData.append('secret', secretKey);
  formData.append('response', token);

  if (ip) {
    formData.append('remoteip', ip);
  }

  // Call Turnstile verification endpoint
  const response = await fetch(
    'https://challenges.cloudflare.com/turnstile/v0/siteverify',
    {
      method: 'POST',
      body: formData,
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    }
  );

  const result: TurnstileVerifyResponse = await response.json();

  return result;
}

/**
 * Verify Turnstile token and throw error if invalid
 *
 * @param token - The token returned by the Turnstile widget
 * @param ip - Optional user IP address
 * @throws Error if verification fails
 */
export async function requireTurnstileVerification(
  token: string,
  ip?: string
): Promise<void> {
  const result = await verifyTurnstileToken(token, ip);

  if (!result.success) {
    const errorMessage = result.error_codes?.join(', ') || 'verification failed';
    throw new Error(`Turnstile verification failed: ${errorMessage}`);
  }
}

/**
 * Check if Turnstile is enabled (secret key is configured)
 */
export function isTurnstileEnabled(): boolean {
  return !!process.env.TURNSTILE_SECRET_KEY;
}

/**
 * Get Turnstile site key for client-side widget
 */
export function getTurnstileSiteKey(): string | undefined {
  return process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
}