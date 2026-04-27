/**
 * Resend Email Client
 *
 * Resend is a modern email API for developers.
 * API Documentation: https://resend.com/docs
 */

import { Resend } from 'resend';

// Initialize Resend client
const resendApiKey = process.env.RESEND_API_KEY;

if (!resendApiKey && process.env.NODE_ENV === 'production') {
  console.warn('RESEND_API_KEY environment variable is not set');
}

export const resend = new Resend(resendApiKey);

/**
 * Send a welcome email to new users
 */
export async function sendWelcomeEmail(
  to: string,
  name: string | null | undefined
): Promise<{ success: boolean; id?: string; error?: string }> {
  try {
    // For development, use onboarding@resend.dev which only sends to your verified email
    const from = process.env.NODE_ENV === 'production'
      ? 'onboarding@ndaquickreview.com'
      : 'onboarding@resend.dev';

    const { data, error } = await resend.emails.send({
      from,
      to,
      subject: 'Welcome to NDA Quick Review!',
      html: generateWelcomeEmailHtml(name),
    });

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true, id: data?.id };
  } catch (error) {
    console.error('Resend welcome email error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Send payment confirmation email
 */
export async function sendPaymentConfirmationEmail(
  to: string,
  amount: number,
  paymentType: 'one-time' | 'subscription'
): Promise<{ success: boolean; id?: string; error?: string }> {
  try {
    const from = process.env.NODE_ENV === 'production'
      ? 'payments@ndaquickreview.com'
      : 'onboarding@resend.dev';

    const { data, error } = await resend.emails.send({
      from,
      to,
      subject: 'Payment Confirmation - NDA Quick Review',
      html: generatePaymentConfirmationEmailHtml(amount, paymentType),
    });

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true, id: data?.id };
  } catch (error) {
    console.error('Resend payment confirmation email error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Send analysis complete notification email
 */
export async function sendAnalysisCompleteEmail(
  to: string,
  analysisId: string
): Promise<{ success: boolean; id?: string; error?: string }> {
  try {
    const from = process.env.NODE_ENV === 'production'
      ? 'notifications@ndaquickreview.com'
      : 'onboarding@resend.dev';

    const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';

    const { data, error } = await resend.emails.send({
      from,
      to,
      subject: 'Your NDA Analysis is Complete',
      html: generateAnalysisCompleteEmailHtml(analysisId, baseUrl),
    });

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true, id: data?.id };
  } catch (error) {
    console.error('Resend analysis complete email error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Generate welcome email HTML
 */
function generateWelcomeEmailHtml(name: string | null | undefined): string {
  const displayName = name || 'there';

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to NDA Quick Review</title>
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
    .button {
      display: inline-block;
      background-color: #2563eb;
      color: #ffffff;
      padding: 12px 24px;
      border-radius: 8px;
      font-weight: 600;
      text-decoration: none;
      margin-top: 24px;
    }
    .features {
      background-color: #f3f4f6;
      border-radius: 8px;
      padding: 20px;
      margin: 24px 0;
    }
    .feature-item {
      margin-bottom: 12px;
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

    <h1>Welcome, ${displayName}!</h1>

    <p>
      Thank you for signing up for NDA Quick Review. We're excited to help you
      analyze your NDA documents quickly and safely.
    </p>

    <div class="features">
      <h3>What you can do with NDA Quick Review:</h3>
      <div class="feature-item">✅ Upload your NDA PDF for instant analysis</div>
      <div class="feature-item">✅ Identify hidden risks and unfavorable clauses</div>
      <div class="feature-item">✅ Get signing recommendations in plain English</div>
      <div class="feature-item">✅ Your first analysis is FREE</div>
    </div>

    <p>
      Ready to get started? Upload your first NDA document and see what our AI
      can uncover.
    </p>

    <a href="${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/upload" class="button">
      Analyze Your First NDA →
    </a>

    <div class="footer">
      <p>
        NDA Quick Review - AI-powered NDA analysis for freelancers
      </p>
      <p style="font-size: 12px;">
        Disclaimer: This tool provides informational analysis only,
        not legal advice. For important contracts, consult an attorney.
      </p>
    </div>
  </div>
</body>
</html>
  `;
}

/**
 * Generate payment confirmation email HTML
 */
function generatePaymentConfirmationEmailHtml(
  amount: number,
  paymentType: 'one-time' | 'subscription'
): string {
  const amountFormatted = `$${amount.toFixed(2)}`;
  const planDescription = paymentType === 'subscription'
    ? 'Monthly Subscription'
    : 'Single NDA Analysis';

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Payment Confirmation</title>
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
    .payment-box {
      background-color: #f0fdf4;
      border: 1px solid #bbf7d0;
      border-radius: 8px;
      padding: 20px;
      margin: 24px 0;
    }
    .amount {
      font-size: 32px;
      font-weight: 700;
      color: #059669;
    }
    .button {
      display: inline-block;
      background-color: #2563eb;
      color: #ffffff;
      padding: 12px 24px;
      border-radius: 8px;
      font-weight: 600;
      text-decoration: none;
      margin-top: 24px;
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

    <h1>Payment Confirmed!</h1>

    <p>Thank you for your payment. Here's your receipt:</p>

    <div class="payment-box">
      <div class="amount">${amountFormatted}</div>
      <p style="margin: 8px 0; color: #047857;">${planDescription}</p>
    </div>

    <p>
      ${paymentType === 'subscription'
        ? 'Your subscription is now active. You can analyze unlimited NDAs each month.'
        : 'You now have one NDA analysis credit available.'
      }
    </p>

    <a href="${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/upload" class="button">
      Start Analyzing →
    </a>

    <div class="footer">
      <p>
        NDA Quick Review - AI-powered NDA analysis for freelancers
      </p>
      <p style="font-size: 12px;">
        Questions? Contact us at support@ndaquickreview.com
      </p>
    </div>
  </div>
</body>
</html>
  `;
}

/**
 * Generate analysis complete email HTML
 */
function generateAnalysisCompleteEmailHtml(
  analysisId: string,
  baseUrl: string
): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Your NDA Analysis is Complete</title>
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
    .button {
      display: inline-block;
      background-color: #2563eb;
      color: #ffffff;
      padding: 12px 24px;
      border-radius: 8px;
      font-weight: 600;
      text-decoration: none;
      margin-top: 24px;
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

    <h1>Your Analysis is Ready!</h1>

    <p>
      We've completed the analysis of your NDA document. View your results now
      to see identified risks and our signing recommendation.
    </p>

    <a href="${baseUrl}/analyze/${analysisId}" class="button">
      View Results →
    </a>

    <div class="footer">
      <p>
        NDA Quick Review - AI-powered NDA analysis for freelancers
      </p>
      <p style="font-size: 12px;">
        Reminder: This is informational analysis, not legal advice.
      </p>
    </div>
  </div>
</body>
</html>
  `;
}