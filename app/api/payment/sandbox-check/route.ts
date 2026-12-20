import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getPaymentMode } from '@/lib/payments';
import {
  generateLicenseKey,
  verifyCashfreeSignature,
  verifyRazorpaySignature,
} from '@/lib/payment-signatures';

const sandboxCheckSchema = z.object({
  gateway: z.enum(['razorpay', 'cashfree']),
});

/**
 * Non-mutating sandbox HMAC self-test endpoint.
 * Verifies the real server-side Razorpay / Cashfree timing-safe HMAC verification logic
 * without writing any fake orders or bypassing /api/payment/verify.
 * Automatically disabled when PAYMENT_MODE === "production".
 */
export async function POST(req: NextRequest) {
  if (getPaymentMode() === 'production') {
    return NextResponse.json(
      { error: 'Sandbox self-test is disabled in production payment mode.' },
      { status: 403 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const parsed = sandboxCheckSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Select either razorpay or cashfree.' }, { status: 400 });
  }

  const { gateway } = parsed.data;
  const ephemeralSecret = crypto.randomBytes(24).toString('hex');
  const testOrderId = `TEST_${gateway.toUpperCase()}_${crypto.randomBytes(3).toString('hex')}`;
  const testPaymentId = `PAY_TEST_${crypto.randomBytes(4).toString('hex')}`;

  if (gateway === 'razorpay') {
    const validSig = crypto
      .createHmac('sha256', ephemeralSecret)
      .update(`${testOrderId}|${testPaymentId}`)
      .digest('hex');

    const validResult = verifyRazorpaySignature({
      orderId: testOrderId,
      paymentId: testPaymentId,
      signature: validSig,
      keySecret: ephemeralSecret,
    });
    const tamperedRejected = !verifyRazorpaySignature({
      orderId: testOrderId,
      paymentId: `${testPaymentId}_TAMPERED`,
      signature: validSig,
      keySecret: ephemeralSecret,
    });

    return NextResponse.json({
      gateway,
      mode: 'sandbox',
      testOrderId,
      validSignatureAccepted: validResult,
      tamperedSignatureRejected: tamperedRejected,
      sampleLicenseKey: generateLicenseKey('idcard-maker'),
      databaseMutated: false,
    });
  }

  const timestamp = String(Math.floor(Date.now() / 1000));
  const rawBody = JSON.stringify({ order_id: testOrderId, payment_id: testPaymentId });
  const validSig = crypto
    .createHmac('sha256', ephemeralSecret)
    .update(`${timestamp}${rawBody}`)
    .digest('base64');

  const validResult = verifyCashfreeSignature({
    timestamp,
    rawBody,
    signature: validSig,
    webhookSecret: ephemeralSecret,
  });
  const tamperedRejected = !verifyCashfreeSignature({
    timestamp: String(Number(timestamp) + 1),
    rawBody,
    signature: validSig,
    webhookSecret: ephemeralSecret,
  });

  return NextResponse.json({
    gateway,
    mode: 'sandbox',
    testOrderId,
    validSignatureAccepted: validResult,
    tamperedSignatureRejected: tamperedRejected,
    sampleLicenseKey: generateLicenseKey('idcard-maker'),
    databaseMutated: false,
  });
}
