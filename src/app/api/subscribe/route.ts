import { NextRequest, NextResponse } from 'next/server';
import { verifyTurnstileToken, isTurnstileEnabled } from '@/lib/turnstile';
import { resend } from '@/lib/resend';
import { applyRateLimit, rateLimitErrorResponse, RATE_LIMITS } from '@/lib/rate-limit';
import { z } from 'zod';

/**
 * Subscribe to Waitlist API
 * POST /api/subscribe
 *
 * Validates email and sends confirmation email
 */

const subscribeSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  turnstileToken: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    // Apply rate limiting
    const { result: rateResult } = applyRateLimit(request, undefined, RATE_LIMITS.SUBSCRIBE);

    if (!rateResult.success) {
      return rateLimitErrorResponse(rateResult.retryAfter) as NextResponse;
    }

    const body = await request.json();

    // Validate input
    const result = subscribeSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error.errors[0]?.message || 'Invalid email' },
        { status: 400 }
      );
    }

    const { email, turnstileToken } = result.data;

    // Verify Turnstile if configured
    if (isTurnstileEnabled() && turnstileToken) {
      const turnstileResult = await verifyTurnstileToken(turnstileToken);

      if (!turnstileResult.success) {
        return NextResponse.json(
          { error: 'Security verification failed' },
          { status: 400 }
        );
      }
    }

    // Send waitlist confirmation email
    const from = process.env.NODE_ENV === 'production'
      ? 'waitlist@ndaquickreview.com'
      : 'onboarding@resend.dev';

    const { error } = await resend.emails.send({
      from,
      to: email,
      subject: 'You\'re on the NDA Quick Review Waitlist!',
      html: generateWaitlistEmailHtml(),
    });

    if (error) {
      console.error('Resend waitlist email error:', error);
      return NextResponse.json(
        { error: 'Could not send confirmation email. Please try again.' },
        { status: 500 }
      );
    }

    // Log subscription (could store in database later)
    console.log('New waitlist subscription:', email);

    return NextResponse.json({
      success: true,
      message: 'Thanks for joining our waitlist! Check your email for confirmation.',
    });
  } catch (error) {
    console.error('Subscribe API error:', error);
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}

/**
 * Generate waitlist confirmation email HTML
 */
function generateWaitlistEmailHtml(): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>You're on the Waitlist</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background-color: #f9fafb;
      margin: 0;
      padding: 20px;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      background-color: #ffffff;
      border-radius: 12px;
      padding: 40px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    }
    .logo {
      font-size: 24px;
      font-weight: 700;
      color: #1f2937;
      margin-bottom: 24px;
    }
    .logo span {
      color: #2563eb;
    }
    h1 {
      font-size: 28px;
      color: #1f2937;
      margin-bottom: 16px;
    }
    p {
      font-size: 16px;
      color: #4b5563;
      line-height: 1.6;
      margin-bottom: 16px;
    }
    .badge {
      display: inline-block;
      background-color: #dbeafe;
      color: #1d4ed8;
      padding: 8px 16px;
      border-radius: 20px;
      font-weight: 600;
      margin: 16px 0;
    }
    .footer {
      font-size: 14px;
      color: #9ca3af;
      margin-top: 32px;
      text-align: center;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="logo">
      <span>NDA</span> Quick Review
    </div>

    <h1>You're on the List!</h1>

    <p>
      Thanks for joining the NDA Quick Review waitlist. We're building something
      exciting to help freelancers and professionals spot hidden risks in NDA documents.
    </p>

    <div class="badge">
      Waitlist Member
    </div>

    <p>
      We'll notify you as soon as we launch. In the meantime, feel free to check
      out our website for updates.
    </p>

    <p>
      <strong>What to expect:</strong>
    </p>
    <ul style="color: #4b5563; margin-bottom: 24px;">
      <li>AI-powered NDA analysis in seconds</li>
      <li>Plain-English explanations of risky clauses</li>
      <li>Signing recommendations you can trust</li>
      <li>Your first analysis is FREE</li>
    </ul>

    <div class="footer">
      <p>
        NDA Quick Review - AI-powered NDA analysis for freelancers
      </p>
      <p style="font-size: 12px;">
        Got questions? Reach out at support@ndaquickreview.com
      </p>
    </div>
  </div>
</body>
</html>
  `;
}