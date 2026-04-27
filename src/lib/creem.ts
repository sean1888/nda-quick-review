/**
 * Creem Payment Client
 *
 * Creem is a payment platform for modern SaaS businesses.
 * API Documentation: https://docs.creem.io/
 */

import crypto from 'crypto';

interface CreemCheckoutOptions {
  amount: number; // Amount in cents (e.g., 199 for $1.99)
  currency: string; // Currency code (e.g., 'USD')
  customerEmail?: string;
  productName: string;
  successUrl: string;
  cancelUrl: string;
  metadata?: Record<string, string>;
}

interface CreemCheckoutResponse {
  id: string;
  url: string;
  status: string;
}

interface CreemWebhookEvent {
  id: string;
  type: 'checkout.completed' | 'checkout.expired' | 'payment.succeeded' | 'payment.failed' | 'subscription.created' | 'subscription.cancelled';
  data: {
    checkout?: {
      id: string;
      customer_email: string;
      amount: number;
      currency: string;
      status: string;
      metadata?: Record<string, string>;
    };
    payment?: {
      id: string;
      checkout_id: string;
      amount: number;
      currency: string;
      status: string;
    };
    subscription?: {
      id: string;
      customer_email: string;
      status: string;
      plan_id: string;
    };
  };
  created_at: string;
}

// Creem API base URL
const CREEM_API_URL = 'https://api.creem.io';

/**
 * Create a Creem checkout session
 */
export async function createCreemCheckout(options: CreemCheckoutOptions): Promise<CreemCheckoutResponse> {
  const apiKey = process.env.CREEM_API_KEY;

  if (!apiKey) {
    throw new Error('CREEM_API_KEY environment variable is not set');
  }

  const response = await fetch(`${CREEM_API_URL}/checkout`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      amount: options.amount,
      currency: options.currency,
      customer_email: options.customerEmail,
      product_name: options.productName,
      success_url: options.successUrl,
      cancel_url: options.cancelUrl,
      metadata: options.metadata,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Creem API error: ${response.status} - ${error}`);
  }

  return response.json();
}

/**
 * Verify Creem webhook signature using HMAC-SHA256
 *
 * @param payload - Raw webhook payload string
 * @param signature - Signature from x-creem-signature header
 * @param secret - Creem webhook secret
 * @returns true if signature is valid
 */
export function verifyCreemWebhook(
  payload: string,
  signature: string,
  secret: string
): boolean {
  // Use Node.js crypto for proper HMAC-SHA256 verification
  // Creem uses HMAC-SHA256 for webhook signatures (similar to Stripe)
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('hex');

  // Use timing-safe comparison to prevent timing attacks
  const sigBuf = Buffer.from(signature);
  const expectedBuf = Buffer.from(expectedSignature);

  // timingSafeEqual throws if buffers have different lengths,
  // so we must handle that case with constant-time behavior
  if (sigBuf.length !== expectedBuf.length) {
    // Constant-time mismatch: compare expected against itself (always equal)
    // so the timing is identical to a successful comparison
    crypto.timingSafeEqual(expectedBuf, expectedBuf);
    return false;
  }

  return crypto.timingSafeEqual(sigBuf, expectedBuf);
}

/**
 * Parse Creem webhook event
 */
export function parseCreemWebhookEvent(payload: string): CreemWebhookEvent {
  return JSON.parse(payload) as CreemWebhookEvent;
}

/**
 * Get checkout status by ID
 */
export async function getCheckoutStatus(checkoutId: string): Promise<CreemCheckoutResponse> {
  const apiKey = process.env.CREEM_API_KEY;

  if (!apiKey) {
    throw new Error('CREEM_API_KEY environment variable is not set');
  }

  const response = await fetch(`${CREEM_API_URL}/checkout/${checkoutId}`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
    },
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Creem API error: ${response.status} - ${error}`);
  }

  return response.json();
}

// Export types
export type { CreemCheckoutOptions, CreemCheckoutResponse, CreemWebhookEvent };