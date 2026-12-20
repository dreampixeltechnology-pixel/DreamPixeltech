import { NextResponse } from 'next/server';
import { getActivePaymentGateway, isGatewayConfigured } from '@/lib/payments';

export async function GET() {
  const activeGateway = getActivePaymentGateway();
  return NextResponse.json({
    activeGateway,
    configured: isGatewayConfigured(activeGateway),
    availableGateways: {
      razorpay: isGatewayConfigured('razorpay'),
      cashfree: isGatewayConfigured('cashfree'),
    },
  });
}
