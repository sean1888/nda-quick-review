'use client';

import Navbar from '@/components/Navbar';
import TurnstileWidget from '@/components/TurnstileWidget';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import PayPalCheckout from '@/components/PayPalCheckout';

export default function PaymentPage() {
  const [paymentMethod, setPaymentMethod] = useState<'creem' | 'paypal'>('creem');
  const [paymentType, setPaymentType] = useState<'one-time' | 'subscription'>('one-time');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const router = useRouter();

  const handleCreemPayment = async () => {
    setLoading(true);
    setError('');

    // Check Turnstile if configured
    if (process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && !turnstileToken) {
      setError('Please complete the security verification');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/creem/create-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          paymentType,
          turnstileToken,
        }),
      });

      const data = await response.json();

      if (response.ok && data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
      } else {
        setError(data.error || 'Failed to create payment session');
        setLoading(false);
      }
    } catch (err) {
      setError('Something went wrong');
      setLoading(false);
    }
  };

  const handlePayPalSuccess = () => {
    router.push('/payment/success');
  };

  const handlePayPalError = (err: unknown) => {
    console.error('PayPal error:', err);
    setError('Payment failed. Please try again.');
  };

  const handleTurnstileSuccess = (token: string) => {
    setTurnstileToken(token);
  };

  const handleTurnstileError = (err: string) => {
    console.error('Turnstile error:', err);
    setError('Security verification failed. Please try again.');
  };

  const handleTurnstileExpire = () => {
    setTurnstileToken(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Choose Your Plan</h2>

            {/* Error display */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-4">
                {error}
              </div>
            )}

            {/* Plan selection */}
            <div className="space-y-4 mb-6">
              <button
                onClick={() => setPaymentType('one-time')}
                className={`w-full p-4 rounded-lg border-2 ${
                  paymentType === 'one-time'
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200'
                }`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-semibold text-gray-900">One-time Analysis</div>
                    <div className="text-sm text-gray-500">Pay per NDA document</div>
                  </div>
                  <div className="text-xl font-bold text-gray-900">$1.99</div>
                </div>
              </button>

              <button
                onClick={() => setPaymentType('subscription')}
                className={`w-full p-4 rounded-lg border-2 ${
                  paymentType === 'subscription'
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200'
                }`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-semibold text-gray-900">Monthly Subscription</div>
                    <div className="text-sm text-gray-500">Unlimited analyses per month</div>
                  </div>
                  <div className="text-xl font-bold text-gray-900">$9.99/mo</div>
                </div>
              </button>
            </div>

            {/* Payment method selection */}
            <div className="mb-6">
              <h3 className="text-sm font-medium text-gray-700 mb-3">Payment Method</h3>
              <div className="flex gap-4">
                <button
                  onClick={() => setPaymentMethod('creem')}
                  className={`flex-1 p-3 rounded-lg border ${
                    paymentMethod === 'creem'
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200'
                  }`}
                >
                  <div className="text-center font-medium">Card (Creem)</div>
                </button>
                <button
                  onClick={() => setPaymentMethod('paypal')}
                  className={`flex-1 p-3 rounded-lg border ${
                    paymentMethod === 'paypal'
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200'
                  }`}
                >
                  <div className="text-center font-medium">PayPal</div>
                </button>
              </div>
            </div>

            {/* Turnstile Widget */}
            {process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && (
              <div className="mb-6 flex justify-center">
                <TurnstileWidget
                  onSuccess={handleTurnstileSuccess}
                  onError={handleTurnstileError}
                  onExpire={handleTurnstileExpire}
                  theme="light"
                  appearance="managed"
                  size="normal"
                  action="payment"
                />
              </div>
            )}

            {/* Payment buttons */}
            {paymentMethod === 'creem' ? (
              <button
                onClick={handleCreemPayment}
                disabled={loading || (process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && !turnstileToken)}
                className="w-full py-3 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
              >
                {loading ? 'Processing...' : `Pay ${paymentType === 'one-time' ? '$1.99' : '$9.99'}`}
              </button>
            ) : (
              <PayPalCheckout
                amount={paymentType === 'one-time' ? 1.99 : 9.99}
                paymentType={paymentType}
                onSuccess={handlePayPalSuccess}
                onError={handlePayPalError}
              />
            )}

            {/* Security notice */}
            <p className="mt-4 text-xs text-gray-500 text-center">
              Payments are processed securely by Creem and PayPal.
              We don't store your card details.
            </p>

            {/* Refund policy */}
            <p className="mt-2 text-xs text-gray-400 text-center">
              7-day refund policy for unsatisfactory results.
              Contact support@ndaquickreview.com for refund requests.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}