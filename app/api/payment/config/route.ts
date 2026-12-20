import { NextResponse } from 'next/server';
import {
  getActivePaymentGateway,
  getGatewayMode,
  getPaymentMode,
  isGatewayConfigured,
} from '@/lib/payments';

export async function GET() {
  const activeGateway = getActivePaymentGateway();
  const mode = getPaymentMode();
  return NextResponse.json({
    activeGateway,
    mode,
    configured: isGatewayConfigured(activeGateway),
    supported: ['razorpay', 'cashfree'],
    availableGateways: {
      razorpay: {
        configured: isGatewayConfigured('razorpay'),
        mode: getGatewayMode('razorpay'),
      },
      cashfree: {
        configured: isGatewayConfigured('cashfree'),
        mode: getGatewayMode('cashfree'),
      },
    },
  });
}
