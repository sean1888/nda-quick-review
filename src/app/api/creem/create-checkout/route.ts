import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { createCreemCheckout } from '@/lib/creem';
import { prisma } from '@/lib/prisma';
import { applyRateLimit, rateLimitErrorResponse, RATE_LIMITS } from '@/lib/rate-limit';
import { z } from 'zod';

const checkoutSchema = z.object({
  paymentType: z.enum(['one-time', 'subscription']),
  turnstileToken: z.string().optional(),
});

/**
 * Create a Creem checkout session
 * POST /api/creem/create-checkout
 */
export async function POST(request: NextRequest) {
  try {
    // Check authentication - use auth() instead of getServerSession
    const session = await auth();

    if (!session?.user?.id || !session.user.email) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Apply rate limiting for authenticated users
    const { result: rateResult } = applyRateLimit(
      request,
      session.user.id,
      RATE_LIMITS.CHECKOUT
    );

    if (!rateResult.success) {
      return rateLimitErrorResponse(rateResult.retryAfter) as NextResponse;
    }

    // Parse request body with proper validation
    const body = await request.json();
    const { paymentType } = checkoutSchema.parse(body);

    // Determine amount and product name based on payment type
    const amount = paymentType === 'one-time' ? 199 : 999; // $1.99 or $9.99
    const productName = paymentType === 'one-time'
      ? 'NDA Quick Review - Single Analysis'
      : 'NDA Quick Review - Monthly Subscription';

    // Get user from database
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    });

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Create Creem checkout session
    const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';
    const checkout = await createCreemCheckout({
      amount,
      currency: 'USD',
      customerEmail: session.user.email,
      productName,
      successUrl: `${baseUrl}/payment/success?checkout_id={CHECKOUT_ID}`,
      cancelUrl: `${baseUrl}/payment`,
      metadata: {
        userId: user.id,
        paymentType,
      },
    });

    // Create pending payment record
    await prisma.payment.create({
      data: {
        userId: user.id,
        amount: amount / 100, // Convert cents to dollars
        currency: 'USD',
        paymentMethod: 'creem',
        paymentType,
        status: 'pending',
        // Note: We don't have the Creem payment ID yet, will update in webhook
      },
    });

    return NextResponse.json({
      checkoutId: checkout.id,
      checkoutUrl: checkout.url,
    });
  } catch (error) {
    console.error('Creem checkout creation error:', error);

    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}