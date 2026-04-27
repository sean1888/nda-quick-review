/**
 * Shared Webhook Utilities
 *
 * Idempotency checking and webhook logging shared across
 * all payment providers (Stripe, PayPal, Creem).
 */

import { prisma } from '@/lib/prisma';

/**
 * Check idempotency - prevent duplicate processing
 *
 * @returns true if this is a new webhook and can be processed
 */
export async function checkIdempotency(
  provider: string,
  eventId: string
): Promise<boolean> {
  const existing = await prisma.webhookLog.findUnique({
    where: {
      provider_eventId: {
        provider,
        eventId,
      },
    },
  });

  if (existing) {
    console.log(`Webhook already processed: ${provider}/${eventId}`);
    return false;
  }

  return true;
}

/**
 * Log webhook processing for idempotency tracking
 */
export async function logWebhookProcessed(
  provider: string,
  eventId: string,
  eventType: string,
  status: string = 'processed',
  payload?: string
): Promise<void> {
  await prisma.webhookLog.create({
    data: {
      provider,
      eventId,
      eventType,
      status,
      payload,
    },
  });
}
