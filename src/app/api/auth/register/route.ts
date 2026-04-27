import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { verifyTurnstileToken, isTurnstileEnabled } from '@/lib/turnstile';
import { sendWelcomeEmail } from '@/lib/resend';
import { applyRateLimit, rateLimitErrorResponse, RATE_LIMITS } from '@/lib/rate-limit';

const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  name: z.string().optional(),
  turnstileToken: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    // Apply rate limiting first
    const { result: rateResult } = applyRateLimit(request, undefined, RATE_LIMITS.REGISTER);

    if (!rateResult.success) {
      return rateLimitErrorResponse(rateResult.retryAfter) as NextResponse;
    }

    const body = await request.json();
    const { email, password, name, turnstileToken } = registerSchema.parse(body);

    // Verify Turnstile token if enabled
    if (isTurnstileEnabled()) {
      if (!turnstileToken) {
        return NextResponse.json(
          { error: 'Security verification required' },
          { status: 400 }
        );
      }

      const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
                 request.headers.get('x-real-ip') ||
                 '127.0.0.1';

      const turnstileResult = await verifyTurnstileToken(turnstileToken, ip);

      if (!turnstileResult.success) {
        return NextResponse.json(
          { error: 'Security verification failed. Please try again.' },
          { status: 400 }
        );
      }
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: 'User already exists with this email' },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
      },
    });

    // Send welcome email (async, don't wait for it)
    sendWelcomeEmail(email, name).then((result) => {
      if (result.success) {
        console.log('Welcome email sent to:', email);
      } else {
        console.error('Failed to send welcome email:', result.error);
      }
    });

    return NextResponse.json({
      success: true,
      message: 'Account created successfully',
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid input', details: error.errors },
        { status: 400 }
      );
    }

    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}