import crypto from 'node:crypto';
import { verifyCashfreeSignature, verifyRazorpaySignature } from '@/lib/payment-signatures';

export type PaymentGateway = 'razorpay' | 'cashfree';

export class PaymentGatewayError extends Error {
  public readonly statusCode: number;

  constructor(message: string, statusCode = 503) {
    super(message);
    this.name = 'PaymentGatewayError';
    this.statusCode = statusCode;
  }
}

export type PaymentMode = 'sandbox' | 'production';

export function getActivePaymentGateway(): PaymentGateway {
  return process.env.PAYMENT_GATEWAY?.trim().toLowerCase() === 'cashfree' ? 'cashfree' : 'razorpay';
}

export function getPaymentMode(): PaymentMode {
  return process.env.PAYMENT_MODE?.trim().toLowerCase() === 'production' ? 'production' : 'sandbox';
}

export function getGatewayMode(gateway: PaymentGateway): PaymentMode {
  if (gateway === 'razorpay') {
    const keyId = process.env.RAZORPAY_KEY_ID?.trim() || '';
    if (keyId.startsWith('rzp_test_')) return 'sandbox';
    if (keyId.startsWith('rzp_live_') && getPaymentMode() === 'production') return 'production';
    return 'sandbox';
  }
  return process.env.CASHFREE_ENV?.trim().toLowerCase() === 'production' && getPaymentMode() === 'production'
    ? 'production'
    : 'sandbox';
}

export function isGatewayConfigured(gateway: PaymentGateway): boolean {
  if (gateway === 'razorpay') {
    const keyId = process.env.RAZORPAY_KEY_ID?.trim() || '';
    const secret = process.env.RAZORPAY_KEY_SECRET?.trim() || '';
    return Boolean(
      keyId &&
        !keyId.includes('REPLACE_ME') &&
        secret &&
        !secret.includes('REPLACE_ME')
    );
  }
  const appId = process.env.CASHFREE_APP_ID?.trim() || '';
  const secret = process.env.CASHFREE_SECRET_KEY?.trim() || '';
  return Boolean(
    appId &&
      !appId.includes('REPLACE_ME') &&
      secret &&
      !secret.includes('REPLACE_ME')
  );
}

export async function createGatewayOrder(input: {
  gateway: PaymentGateway;
  orderNumber: string;
  amountInr: number;
  currency: 'INR';
  buyerName: string;
  buyerEmail: string;
  buyerPhone?: string;
}) {
  if (!isGatewayConfigured(input.gateway)) {
    throw new PaymentGatewayError(
      `${input.gateway === 'razorpay' ? 'Razorpay' : 'Cashfree'} test/live credentials are not configured on the server yet.`,
      503
    );
  }

  const amountSubunits = Math.round(input.amountInr * 100);
  const gatewayMode = getGatewayMode(input.gateway);

  if (input.gateway === 'razorpay') {
    const keyId = process.env.RAZORPAY_KEY_ID!.trim();
    const keySecret = process.env.RAZORPAY_KEY_SECRET!.trim();
    const authHeader = Buffer.from(`${keyId}:${keySecret}`).toString('base64');

    if (getPaymentMode() === 'sandbox' && keyId.startsWith('rzp_live_')) {
      throw new PaymentGatewayError(
        'Refusing to use live Razorpay keys while PAYMENT_MODE is set to sandbox. Use rzp_test_* keys for testing.',
        400
      );
    }

    const res = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${authHeader}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: amountSubunits,
        currency: input.currency,
        receipt: input.orderNumber,
      }),
    });

    if (!res.ok) {
      throw new PaymentGatewayError('Failed to create Razorpay payment order.', 502);
    }
    const data = (await res.json()) as { id: string };
    return {
      gateway: 'razorpay' as const,
      gatewayOrderId: data.id,
      checkoutPayload: {
        publicKeyId: keyId,
        amountSubunits,
        currency: 'INR' as const,
        environment: gatewayMode,
      },
    };
  }

  const appId = process.env.CASHFREE_APP_ID!.trim();
  const secretKey = process.env.CASHFREE_SECRET_KEY!.trim();
  const isProd = gatewayMode === 'production';
  const baseUrl = isProd ? 'https://api.cashfree.com/pg' : 'https://sandbox.cashfree.com/pg';
  const returnUrl = `${(process.env.APP_URL || 'https://dreampixeltechnology.in').replace(/\/$/, '')}/checkout?order_id=${encodeURIComponent(input.orderNumber)}`;

  const res = await fetch(`${baseUrl}/orders`, {
    method: 'POST',
    headers: {
      'x-client-id': appId,
      'x-client-secret': secretKey,
      'x-api-version': '2023-08-01',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      order_id: input.orderNumber,
      order_amount: Number(input.amountInr.toFixed(2)),
      order_currency: input.currency,
      customer_details: {
        customer_id: crypto.createHash('sha256').update(input.buyerEmail).digest('hex').slice(0, 24),
        customer_name: input.buyerName,
        customer_email: input.buyerEmail,
        customer_phone: input.buyerPhone?.replace(/[^\d]/g, '').slice(-10) || '9999999999',
      },
      order_meta: { return_url: returnUrl },
    }),
  });

  if (!res.ok) {
    throw new PaymentGatewayError('Failed to create Cashfree payment order.', 502);
  }
  const data = (await res.json()) as { order_id: string; payment_session_id: string };
  return {
    gateway: 'cashfree' as const,
    gatewayOrderId: data.order_id,
    checkoutPayload: {
      paymentSessionId: data.payment_session_id,
      amountSubunits,
      currency: 'INR' as const,
      environment: (isProd ? 'production' : 'sandbox') as 'production' | 'sandbox',
    },
  };
}

export function verifyGatewayPaymentSignature(params: {
  gateway: PaymentGateway;
  gatewayOrderId: string;
  gatewayPaymentId: string;
  signature: string;
  rawBody?: string;
  webhookTimestamp?: string;
}): boolean {
  if (params.gateway === 'razorpay') {
    const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim();
    if (!keySecret || keySecret.includes('REPLACE_ME')) return false;
    return verifyRazorpaySignature({
      orderId: params.gatewayOrderId,
      paymentId: params.gatewayPaymentId,
      signature: params.signature,
      keySecret,
    });
  }
  const webhookSecret =
    process.env.CASHFREE_WEBHOOK_SECRET?.trim() || process.env.CASHFREE_SECRET_KEY?.trim();
  if (!webhookSecret || webhookSecret.includes('REPLACE_ME')) return false;
  return verifyCashfreeSignature({
    timestamp: params.webhookTimestamp || '',
    rawBody: params.rawBody || '',
    signature: params.signature,
    webhookSecret,
  });
}
