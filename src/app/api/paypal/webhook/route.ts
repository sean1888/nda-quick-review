import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { checkIdempotency, logWebhookProcessed } from '@/lib/webhook-utils';

/**
 * PayPal Webhook Handler
 * POST /api/paypal/webhook
 *
 * Handles PayPal webhook notifications for payment events.
 * Includes signature verification and idempotency protection.
 *
 * PayPal webhook event types:
 * - PAYMENT.CAPTURE.COMPLETED: Payment capture completed
 * - PAYMENT.CAPTURE.DENIED: Payment capture denied
 * - PAYMENT.CAPTURE.PENDING: Payment capture pending
 * - CHECKOUT.ORDER.APPROVED: Checkout order approved
 * - CHECKOUT.ORDER.COMPLETED: Checkout order completed
 */

interface PayPalWebhookEvent {
  id: string;
  event_type: string;
  resource: {
    id: string;
    amount?: {
      value: string;
      currency_code: string;
    };
    custom_id?: string;
    payer?: {
      email_address: string;
      payer_id: string;
    };
    purchase_units?: Array<{
      reference_id?: string;
      custom_id?: string;
      amount?: {
        value: string;
        currency_code: string;
      };
    }>;
  };
  create_time: string;
}

/**
 * Get PayPal API access token
 * Uses client credentials flow for webhook verification
 */
async function getPayPalAccessToken(): Promise<string> {
  const clientId = process.env.PAYPAL_CLIENT_ID;
  const clientSecret = process.env.PAYPAL_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error('PayPal credentials not configured');
  }

  const isSandbox = process.env.PAYPAL_MODE === 'sandbox';
  const baseUrl = isSandbox ? 'https://api-m.sandbox.paypal.com' : 'https://api-m.paypal.com';

  const response = await fetch(`${baseUrl}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Authorization': `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString('base64')}`,
    },
    body: 'grant_type=client_credentials',
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Failed to get PayPal access token: ${error}`);
  }

  const data = await response.json();
  return data.access_token;
}

/**
 * Verify PayPal webhook signature
 *
 * Uses PayPal's official verification API to validate webhook signatures.
 * Reference: https://developer.paypal.com/api/rest/webhooks/rest/#verify-webhook-signature
 */
async function verifyPayPalSignature(
  request: NextRequest,
  payload: string
): Promise<boolean> {
  const transmissionId = request.headers.get('paypal-transmission-id');
  const transmissionTime = request.headers.get('paypal-transmission-time');
  const certId = request.headers.get('paypal-cert-id');
  const transmissionSig = request.headers.get('paypal-transmission-sig');
  const webhookId = process.env.PAYPAL_WEBHOOK_ID;

  // In development/test mode, skip verification if explicitly configured
  if (process.env.NODE_ENV === 'development' && process.env.PAYPAL_SKIP_VERIFY === 'true') {
    console.log('⚠️ PayPal signature verification skipped (development mode)');
    return true;
  }

  // Validate required headers exist
  if (!transmissionId || !transmissionTime || !certId || !transmissionSig || !webhookId) {
    console.error('Missing PayPal webhook headers or webhook ID');
    return false;
  }

  try {
    const accessToken = await getPayPalAccessToken();
    const isSandbox = process.env.PAYPAL_MODE === 'sandbox';
    const baseUrl = isSandbox ? 'https://api-m.sandbox.paypal.com' : 'https://api-m.paypal.com';

    // Call PayPal's verification API
    const verifyResponse = await fetch(`${baseUrl}/v1/notifications/verify-webhook-signature`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        transmission_id: transmissionId,
        transmission_time: transmissionTime,
        cert_id: certId,
        webhook_id: webhookId,
        actual_sig: transmissionSig,
        actual_payload: payload,
      }),
    });

    if (!verifyResponse.ok) {
      console.error('PayPal verification API failed:', verifyResponse.status);
      return false;
    }

    const result = await verifyResponse.json();
    return result.verification_status === 'SUCCESS';
  } catch (error) {
    console.error('PayPal signature verification error:', error);
    return false;
  }
}

export async function POST(request: NextRequest) {
  // Clone request before reading body, so error handler can access payload
  const clonedRequest = request.clone();
  let payload: string;

  try {
    // Get raw payload
    payload = await request.text();

    // Verify webhook signature
    const isValid = await verifyPayPalSignature(request, payload);

    if (!isValid) {
      console.error('PayPal webhook signature verification failed');
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 400 }
      );
    }

    // Parse event
    const event: PayPalWebhookEvent = JSON.parse(payload);

    console.log('PayPal webhook event:', event.event_type, event.id);

    // Idempotency check - prevent duplicate processing
    const canProcess = await checkIdempotency('paypal', event.id);

    if (!canProcess) {
      // Already processed, return success without re-processing
      return NextResponse.json({ received: true, alreadyProcessed: true });
    }

    // Handle different event types
    switch (event.event_type) {
      case 'CHECKOUT.ORDER.APPROVED':
        await handleCheckoutOrderApproved(event);
        break;

      case 'CHECKOUT.ORDER.COMPLETED':
        await handleCheckoutOrderCompleted(event);
        break;

      case 'PAYMENT.CAPTURE.COMPLETED':
        await handlePaymentCaptureCompleted(event);
        break;

      case 'PAYMENT.CAPTURE.DENIED':
        await handlePaymentCaptureDenied(event);
        break;

      case 'PAYMENT.CAPTURE.PENDING':
        await handlePaymentCapturePending(event);
        break;

      default:
        console.log('Unhandled PayPal webhook event type:', event.event_type);
    }

    // Log successful processing
    await logWebhookProcessed('paypal', event.id, event.event_type, 'processed');

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('PayPal webhook error:', error);

    // Log failure if we have event data
    try {
      const errorPayload = await clonedRequest.text();
      const event = JSON.parse(errorPayload);
      await logWebhookProcessed('paypal', event.id, event.event_type, 'failed', errorPayload);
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
 * Handle CHECKOUT.ORDER.APPROVED event
 * The buyer approved the payment but capture hasn't happened yet
 */
async function handleCheckoutOrderApproved(event: PayPalWebhookEvent) {
  const orderId = event.resource.id;
  const customId = event.resource.custom_id;

  console.log('Checkout order approved:', orderId);

  // Note: You may need to capture the payment here if using manual capture
  // For automatic capture, this is just informational
}

/**
 * Handle CHECKOUT.ORDER.COMPLETED event
 * The checkout order is fully completed
 */
async function handleCheckoutOrderCompleted(event: PayPalWebhookEvent) {
  const orderId = event.resource.id;
  const customId = event.resource.custom_id;
  const payerEmail = event.resource.payer?.email_address;
  const amount = event.resource.purchase_units?.[0]?.amount?.value;
  const currency = event.resource.purchase_units?.[0]?.amount?.currency_code || 'USD';

  // Parse custom_id to get userId and paymentType
  // custom_id format: userId|paymentType
  const customData = customId ? customId.split('|') : [];
  const userId = customData[0];
  const paymentType = customData[1] || 'one-time';

  if (!userId) {
    console.error('No userId in PayPal custom_id');
    return;
  }

  // Find and update pending payment
  await prisma.payment.updateMany({
    where: {
      userId,
      status: 'pending',
      paymentMethod: 'paypal',
    },
    data: {
      status: 'completed',
      paypalPaymentId: orderId,
    },
  });

  // If subscription, create subscription record
  if (paymentType === 'subscription') {
    await prisma.subscription.create({
      data: {
        userId,
        paypalSubscriptionId: orderId,
        status: 'active',
        plan: 'monthly',
        price: parseFloat(amount || '9.99'),
      },
    });
  }

  console.log('Checkout order completed for user:', userId);
}

/**
 * Handle PAYMENT.CAPTURE.COMPLETED event
 * Payment capture was successful
 */
async function handlePaymentCaptureCompleted(event: PayPalWebhookEvent) {
  const captureId = event.resource.id;
  const amount = event.resource.amount?.value;
  const currency = event.resource.amount?.currency_code || 'USD';

  console.log('Payment capture completed:', captureId);
}

/**
 * Handle PAYMENT.CAPTURE.DENIED event
 * Payment capture was denied
 */
async function handlePaymentCaptureDenied(event: PayPalWebhookEvent) {
  const captureId = event.resource.id;
  const customId = event.resource.custom_id;

  // Parse userId from customId
  const userId = customId?.split('|')[0];

  if (!userId) return;

  // Update payment status to failed
  await prisma.payment.updateMany({
    where: {
      userId,
      status: 'pending',
      paymentMethod: 'paypal',
    },
    data: {
      status: 'failed',
    },
  });

  console.log('Payment capture denied for user:', userId);
}

/**
 * Handle PAYMENT.CAPTURE.PENDING event
 * Payment capture is pending review
 */
async function handlePaymentCapturePending(event: PayPalWebhookEvent) {
  const captureId = event.resource.id;
  const customId = event.resource.custom_id;

  const userId = customId?.split('|')[0];

  if (!userId) return;

  // Update payment status to pending review
  await prisma.payment.updateMany({
    where: {
      userId,
      status: 'pending',
      paymentMethod: 'paypal',
    },
    data: {
      status: 'pending_review',
    },
  });

  console.log('Payment capture pending for user:', userId);
}