import { NextRequest, NextResponse } from 'next/server';
import { parseCreemWebhookEvent, verifyCreemWebhook, CreemWebhookEvent } from '@/lib/creem';
import { prisma } from '@/lib/prisma';
import { checkIdempotency, logWebhookProcessed } from '@/lib/webhook-utils';

/**
 * Creem Webhook Handler
 * POST /api/creem/webhook
 *
 * Handles the following events:
 * - checkout.completed: Payment completed
 * - checkout.expired: Checkout session expired
 * - payment.succeeded: Payment successful
 * - payment.failed: Payment failed
 *
 * Security: Signature verification + idempotency protection
 */

export async function POST(request: NextRequest) {
  // Clone request before reading body, so error handler can access payload
  const clonedRequest = request.clone();
  let payload: string;

  try {
    // Get raw payload
    payload = await request.text();

    // Get signature from header
    const signature = request.headers.get('x-creem-signature') || '';
    const webhookSecret = process.env.CREEM_WEBHOOK_SECRET;

    // Verify webhook signature (CRITICAL for security)
    if (webhookSecret) {
      const isValid = verifyCreemWebhook(payload, signature, webhookSecret);

      if (!isValid) {
        console.error('Creem webhook signature verification failed');
        return NextResponse.json(
          { error: 'Invalid signature' },
          { status: 400 }
        );
      }
    } else {
      // Log warning if no secret configured (should not happen in production)
      console.warn('⚠️ CREEM_WEBHOOK_SECRET not configured - webhook signature not verified');
      if (process.env.NODE_ENV === 'production') {
        return NextResponse.json(
          { error: 'Webhook secret not configured' },
          { status: 500 }
        );
      }
    }

    // Parse event
    const event = parseCreemWebhookEvent(payload);

    console.log('Creem webhook event:', event.type, event.id);

    // Idempotency check - prevent duplicate processing
    const canProcess = await checkIdempotency('creem', event.id);

    if (!canProcess) {
      // Already processed, return success without re-processing
      return NextResponse.json({ received: true, alreadyProcessed: true });
    }

    // Handle different event types
    switch (event.type) {
      case 'checkout.completed':
        await handleCheckoutCompleted(event);
        break;

      case 'checkout.expired':
        await handleCheckoutExpired(event);
        break;

      case 'payment.succeeded':
        await handlePaymentSucceeded(event);
        break;

      case 'payment.failed':
        await handlePaymentFailed(event);
        break;

      case 'subscription.created':
        await handleSubscriptionCreated(event);
        break;

      case 'subscription.cancelled':
        await handleSubscriptionCancelled(event);
        break;

      default:
        console.log('Unhandled Creem webhook event type:', event.type);
    }

    // Log successful processing
    await logWebhookProcessed('creem', event.id, event.type, 'processed');

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Creem webhook error:', error);

    // Log failure if we can parse event data
    try {
      const errorPayload = await clonedRequest.text();
      const event = parseCreemWebhookEvent(errorPayload);
      await logWebhookProcessed('creem', event.id, event.type, 'failed', errorPayload);
    } catch {
      // Could not parse event, skip logging
    }

    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 500 }
    );
  }
}

/**
 * Handle checkout.completed event
 */
async function handleCheckoutCompleted(event: CreemWebhookEvent) {
  const checkout = event.data.checkout;

  if (!checkout) {
    console.error('No checkout data in event');
    return;
  }

  const userId = checkout.metadata?.userId;
  const paymentType = checkout.metadata?.paymentType || 'one-time';

  if (!userId) {
    console.error('No userId in checkout metadata');
    return;
  }

  // Update payment record
  await prisma.payment.updateMany({
    where: {
      userId,
      status: 'pending',
      paymentMethod: 'creem',
    },
    data: {
      status: 'completed',
      // Note: Update with Creem checkout ID if available
    },
  });

  // If subscription, create/update subscription record
  if (paymentType === 'subscription') {
    await prisma.subscription.create({
      data: {
        userId,
        status: 'active',
        plan: 'monthly',
        price: checkout.amount / 100,
      },
    });
  }

  console.log('Checkout completed for user:', userId);
}

/**
 * Handle checkout.expired event
 */
async function handleCheckoutExpired(event: CreemWebhookEvent) {
  const checkout = event.data.checkout;

  if (!checkout) return;

  const userId = checkout.metadata?.userId;

  if (!userId) return;

  // Update payment record to expired
  await prisma.payment.updateMany({
    where: {
      userId,
      status: 'pending',
      paymentMethod: 'creem',
    },
    data: {
      status: 'expired',
    },
  });

  console.log('Checkout expired for user:', userId);
}

/**
 * Handle payment.succeeded event
 */
async function handlePaymentSucceeded(event: CreemWebhookEvent) {
  const payment = event.data.payment;

  if (!payment) return;

  console.log('Payment succeeded:', payment.id);
}

/**
 * Handle payment.failed event
 */
async function handlePaymentFailed(event: CreemWebhookEvent) {
  const payment = event.data.payment;

  if (!payment) return;

  console.log('Payment failed:', payment.id);
}

/**
 * Handle subscription.created event
 */
async function handleSubscriptionCreated(event: CreemWebhookEvent) {
  const subscription = event.data.subscription;

  if (!subscription) return;

  console.log('Subscription created:', subscription.id);
}

/**
 * Handle subscription.cancelled event
 */
async function handleSubscriptionCancelled(event: CreemWebhookEvent) {
  const subscription = event.data.subscription;

  if (!subscription) return;

  // Update subscription status - use customer_email to find user
  const user = await prisma.user.findUnique({
    where: { email: subscription.customer_email },
  });

  if (!user) {
    console.error('User not found for subscription cancellation:', subscription.customer_email);
    return;
  }

  // Update user's subscription status
  await prisma.subscription.updateMany({
    where: {
      userId: user.id,
      status: 'active',
    },
    data: {
      status: 'cancelled',
    },
  });

  console.log('Subscription cancelled for user:', user.id);
}