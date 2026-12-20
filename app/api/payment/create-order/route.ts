import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import type { RowDataPacket } from 'mysql2/promise';
import { getServerAuthSession } from '@/lib/auth';
import { DatabaseUnavailableError, dbExecute, dbQuery } from '@/lib/db';
import { createGatewayOrder, getActivePaymentGateway, PaymentGatewayError } from '@/lib/payments';
import { createOrderSchema } from '@/lib/validation';

interface ProductPriceRow extends RowDataPacket {
  id: number;
  title: string;
  price: string;
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const parsed = createOrderSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Please check your order details.', fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const session = await getServerAuthSession();
  const gateway = parsed.data.gateway ?? getActivePaymentGateway();
  const orderNumber = `DPO-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;

  try {
    const products = await dbQuery<ProductPriceRow[]>(
      "SELECT id, title, price FROM products WHERE slug = ? AND status = 'published' LIMIT 1",
      [parsed.data.productSlug]
    );
    const product = products[0];
    if (!product) {
      return NextResponse.json({ error: 'Selected product was not found.' }, { status: 404 });
    }
    const authoritativeAmount = Number(product.price);
    if (!Number.isFinite(authoritativeAmount) || authoritativeAmount < 1) {
      return NextResponse.json({ error: 'Product is not configured for online checkout.' }, { status: 400 });
    }

    const gatewayOrder = await createGatewayOrder({
      gateway,
      orderNumber,
      amountInr: authoritativeAmount,
      currency: 'INR',
      buyerName: parsed.data.buyerName,
      buyerEmail: parsed.data.buyerEmail,
      buyerPhone: parsed.data.buyerPhone || undefined,
    });

    await dbExecute(
      `INSERT INTO orders
         (order_number, user_id, product_id, buyer_name, buyer_email, buyer_phone,
          gateway, gateway_order_id, amount, currency, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'INR', 'pending')`,
      [
        orderNumber,
        session?.user.id ? Number(session.user.id) : null,
        product.id,
        parsed.data.buyerName,
        parsed.data.buyerEmail,
        parsed.data.buyerPhone || null,
        gatewayOrder.gateway,
        gatewayOrder.gatewayOrderId,
        authoritativeAmount.toFixed(2),
      ]
    );

    return NextResponse.json(
      {
        orderNumber,
        productTitle: product.title,
        gateway: gatewayOrder.gateway,
        gatewayOrderId: gatewayOrder.gatewayOrderId,
        amount: authoritativeAmount.toFixed(2),
        currency: 'INR',
        checkoutPayload: gatewayOrder.checkoutPayload,
      },
      { status: 201 }
    );
  } catch (err) {
    if (err instanceof DatabaseUnavailableError || err instanceof PaymentGatewayError) {
      return NextResponse.json({ error: err.message }, { status: err.statusCode });
    }
    return NextResponse.json({ error: 'Could not initialize payment order.' }, { status: 500 });
  }
}
