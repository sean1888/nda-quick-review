import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { applyRateLimit, rateLimitErrorResponse, RATE_LIMITS } from '@/lib/rate-limit';

// NDA Analysis Prompt - cached for efficiency
const NDA_ANALYSIS_PROMPT = `You are a professional NDA review assistant. Please analyze the following NDA document and extract the following information:

1. Core Terms Summary
   - Confidentiality scope definition (what information is considered confidential)
   - Confidentiality period (how long)
   - Parties involved (who is the disclosing party, who is the receiving party)
   - Breach liability terms (consequences of breach)

2. Potential Risk Points (focus on content unfavorable to the receiving party)
   - Whether there is an unlimited or excessively long confidentiality period
   - Whether the penalty amount is too high or unclear
   - Whether the intellectual property ownership clause is reasonable
   - Whether the jurisdiction/arbitration location is unfavorable to the receiving party
   - Whether there are "reverse license" or "improvement ownership" clauses
   - Whether the definition of confidential information is too broad
   - Whether there is unilateral termination or modification rights
   - Other hidden clauses that may be unfavorable to the receiving party

3. Signing Recommendation
   - Clearly state: can sign / recommend modification before signing / do not recommend signing
   - Explain the reason
   - If modification is needed, specify the clause number and modification suggestion

Please output in JSON format as follows:
{
  "summary": {
    "confidentialScope": "...",
    "duration": "...",
    "disclosingParty": "...",
    "receivingParty": "...",
    "breachTerms": "..."
  },
  "risks": [
    {
      "type": "...",
      "clause": "...",
      "content": "...",
      "severity": "high/medium/low",
      "suggestion": "..."
    }
  ],
  "recommendation": {
    "action": "can_sign/modify_before_sign/do_not_sign",
    "reason": "...",
    "modificationsNeeded": [...]
  }
}`;

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Apply rate limiting - use user-based limit for authenticated users
    const { result: rateResult } = applyRateLimit(
      request,
      session.user.id,
      RATE_LIMITS.ANALYZE_USER
    );

    if (!rateResult.success) {
      return rateLimitErrorResponse(rateResult.retryAfter) as NextResponse;
    }

    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    if (file.type !== 'application/pdf') {
      return NextResponse.json({ error: 'Only PDF files are supported' }, { status: 400 });
    }

    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json({ error: 'File size exceeds 5MB limit' }, { status: 400 });
    }

    // Single aggregated query instead of 3 separate queries
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      include: {
        subscriptions: {
          where: { status: 'active' },
        },
        payments: {
          where: {
            paymentType: 'one_time',
            status: 'completed',
          },
        },
        _count: {
          select: { analyses: true },
        },
      },
    });

    const hasActiveSubscription = user?.subscriptions?.length > 0;

    // Check if user has remaining analyses (subscription or one-time payment)
    if (!hasActiveSubscription) {
      const paidCount = user?.payments?.length || 0;
      const usedCount = user?._count?.analyses || 0;

      if (usedCount >= paidCount) {
        return NextResponse.json(
          { error: 'No analyses remaining. Please purchase more or subscribe.' },
          { status: 402 }
        );
      }
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Validate API configuration
    if (!process.env.ANTHROPIC_API_KEY) {
      console.error('ANTHROPIC_API_KEY is not configured');
      return NextResponse.json({ error: 'Service configuration error' }, { status: 500 });
    }

    const anthropicResponse = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 16000,
        // Enable prompt caching for the system prompt (reduces cost ~90% on repeated requests)
        system: [
          {
            type: 'text',
            text: NDA_ANALYSIS_PROMPT,
            cache_control: { type: 'ephemeral' },
          },
        ],
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: 'Please analyze this NDA document.',
              },
              {
                type: 'document',
                source: {
                  type: 'base64',
                  media_type: 'application/pdf',
                  data: buffer.toString('base64'),
                },
              },
            ],
          },
        ],
      }),
    });

    // Handle API errors
    if (!anthropicResponse.ok) {
      const errorData = await anthropicResponse.json();
      console.error('Anthropic API error:', errorData);
      return NextResponse.json(
        { error: errorData.error?.message || 'AI analysis failed' },
        { status: anthropicResponse.status }
      );
    }

    const anthropicData = await anthropicResponse.json();

    // Safely extract analysis result
    if (!anthropicData.content || anthropicData.content.length === 0) {
      console.error('Empty response from Anthropic:', anthropicData);
      return NextResponse.json(
        { error: 'AI returned empty response' },
        { status: 502 }
      );
    }

    const analysisResult = anthropicData.content[0]?.text || '';

    const analysis = await prisma.analysis.create({
      data: {
        userId: session.user.id,
        fileName: file.name,
        fileSize: file.size,
        result: analysisResult,
      },
    });

    return NextResponse.json({ id: analysis.id });
  } catch (error) {
    console.error('Analysis error:', error);
    return NextResponse.json({ error: 'Analysis failed' }, { status: 500 });
  }
}