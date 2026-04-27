import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { sendWelcomeEmail, sendPaymentConfirmationEmail, sendAnalysisCompleteEmail } from '@/lib/resend';
import { z } from 'zod';

/**
 * Send Email API
 * POST /api/send-email
 *
 * Request body:
 * {
 *   type: 'welcome' | 'payment-confirmation' | 'analysis-complete',
 *   data: {
 *     name?: string,
 *     amount?: number,
 *     paymentType?: 'one-time' | 'subscription',
 *     analysisId?: string
 *   }
 * }
 */

const emailRequestSchema = z.object({
  type: z.enum(['welcome', 'payment-confirmation', 'analysis-complete']),
  data: z.object({
    name: z.string().optional(),
    amount: z.number().optional(),
    paymentType: z.enum(['one-time', 'subscription']).optional(),
    analysisId: z.string().optional(),
  }).optional(),
});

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

    // Parse request body with proper validation
    const body = await request.json();
    const { type, data } = emailRequestSchema.parse(body);

    let result;

    switch (type) {
      case 'welcome':
        result = await sendWelcomeEmail(
          session.user.email,
          data?.name || session.user.name
        );
        break;

      case 'payment-confirmation':
        if (!data?.amount) {
          return NextResponse.json(
            { error: 'Missing payment amount' },
            { status: 400 }
          );
        }
        result = await sendPaymentConfirmationEmail(
          session.user.email,
          data.amount,
          data.paymentType || 'one-time'
        );
        break;

      case 'analysis-complete':
        if (!data?.analysisId) {
          return NextResponse.json(
            { error: 'Missing analysis ID' },
            { status: 400 }
          );
        }
        result = await sendAnalysisCompleteEmail(
          session.user.email,
          data.analysisId
        );
        break;
    }

    if (!result.success) {
      return NextResponse.json(
        { error: result.error || 'Failed to send email' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      messageId: result.id,
    });
  } catch (error) {
    console.error('Send email API error:', error);

    return NextResponse.json(
      { error: 'Failed to send email' },
      { status: 500 }
    );
  }
}