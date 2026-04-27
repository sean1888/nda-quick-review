'use client';

import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';

interface PayPalCheckoutProps {
  amount: number;
  paymentType: 'one_time' | 'subscription';
  onSuccess: () => void;
  onError: (error: unknown) => void;
}

export default function PayPalCheckout({ amount, paymentType, onSuccess, onError }: PayPalCheckoutProps) {
  const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || '';

  if (!clientId) {
    return <div className="text-red-500">PayPal not configured</div>;
  }

  return (
    <PayPalScriptProvider
      options={{
        clientId,
        intent: paymentType === 'subscription' ? 'subscribe' : 'capture',
      }}
    >
      <PayPalButtons
        style={{
          layout: 'vertical',
          color: 'blue',
          shape: 'rect',
          label: paymentType === 'subscription' ? 'subscribe' : 'paypal',
        }}
        createOrder={(data, actions) => {
          return actions.order.create({
            intent: 'CAPTURE',
            purchase_units: [
              {
                amount: {
                  value: amount.toFixed(2),
                  currency_code: 'USD',
                },
              },
            ],
          });
        }}
        onApprove={(data, actions) => {
          return actions.order!.capture().then((details) => {
            onSuccess();
          });
        }}
        onError={(err) => {
          onError(err);
        }}
      />
    </PayPalScriptProvider>
  );
}