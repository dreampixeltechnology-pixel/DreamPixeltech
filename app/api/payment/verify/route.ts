import { NextRequest, NextResponse } from 'next/server';
import type { RowDataPacket } from 'mysql2/promise';
import { DatabaseUnavailableError, withTransaction } from '@/lib/db';
import { generateLicenseKey } from '@/lib/payment-signatures';
import { verifyGatewayPaymentSignature } from '@/lib/payments';
import { verifyPaymentSchema } from '@/lib/validation';

interface OrderJoinRow extends RowDataPacket {
  id: number;
  order_number: string;
  user_id: number | null;
  product_id: number;
  status: 'pending' | 'paid' | 'failed' | 'refunded';
  app_slug: string | null;
  license_credits: number | null;
  license_duration_days: number | null;
}

export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const parsed = verifyPaymentSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid payment verification parameters.' }, { status: 400 });
  }

  const signatureOk = verifyGatewayPaymentSignature({
    gateway: parsed.data.gateway,
    gatewayOrderId: parsed.data.gatewayOrderId,
    gatewayPaymentId: parsed.data.gatewayPaymentId,
    signature: parsed.data.signature,
    rawBody,
    webhookTimestamp: req.headers.get('x-webhook-timestamp') || '',
  });
  if (!signatureOk) {
    return NextResponse.json({ verified: false, error: 'Payment signature verification failed.' }, { status: 400 });
  }

  try {
    const outcome = await withTransaction(async (conn) => {
      const [rows] = await conn.execute<OrderJoinRow[]>(
        `SELECT o.id, o.order_number, o.user_id, o.product_id, o.status,
                p.app_slug, p.license_credits, p.license_duration_days
         FROM orders o INNER JOIN products p ON p.id = o.product_id
         WHERE o.gateway = ? AND o.gateway_order_id = ? LIMIT 1 FOR UPDATE`,
        [parsed.data.gateway, parsed.data.gatewayOrderId]
      );
      const order = rows[0];
      if (!order) return { found: false as const };
      if (order.status === 'paid') {
        return { found: true as const, alreadyPaid: true as const, orderNumber: order.order_number, licenseKey: null };
      }

      await conn.execute(
        `UPDATE orders SET status = 'paid', gateway_payment_id = ?, gateway_signature = ?, paid_at = NOW() WHERE id = ?`,
        [parsed.data.gatewayPaymentId, parsed.data.signature, order.id]
      );
      await conn.execute('UPDATE products SET sales_count = sales_count + 1 WHERE id = ?', [order.product_id]);

      let licenseKey: string | null = null;
      if (order.app_slug) {
        licenseKey = generateLicenseKey(order.app_slug);
        const expiresAt = order.license_duration_days
          ? new Date(Date.now() + order.license_duration_days * 86_400_000)
          : null;
        await conn.execute(
          `INSERT INTO licenses (license_key, app_slug, user_id, order_id, status, remaining_credits, expires_at)
           VALUES (?, ?, ?, ?, 'active', ?, ?)`,
          [licenseKey, order.app_slug, order.user_id, order.id, Math.max(0, order.license_credits ?? 100), expiresAt]
        );
      }
      return { found: true as const, alreadyPaid: false as const, orderNumber: order.order_number, licenseKey };
    });

    if (!outcome.found) {
      return NextResponse.json({ verified: false, error: 'Order record not found.' }, { status: 404 });
    }
    return NextResponse.json({
      verified: true,
      orderNumber: outcome.orderNumber,
      alreadyPaid: outcome.alreadyPaid,
      licenseKey: outcome.licenseKey,
    });
  } catch (err) {
    if (err instanceof DatabaseUnavailableError) {
      return NextResponse.json({ verified: false, error: err.message }, { status: 503 });
    }
    return NextResponse.json({ verified: false, error: 'Could not finalize payment verification.' }, { status: 500 });
  }
}
