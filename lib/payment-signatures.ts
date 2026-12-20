import crypto from 'node:crypto';

function timingSafeEqualUtf8(expected: string, provided: string): boolean {
  const a = Buffer.from(expected, 'utf8');
  const b = Buffer.from(provided, 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function verifyRazorpaySignature(params: {
  orderId: string;
  paymentId: string;
  signature: string;
  keySecret: string;
}): boolean {
  if (!params.orderId || !params.paymentId || !params.signature || !params.keySecret) return false;
  const expected = crypto
    .createHmac('sha256', params.keySecret)
    .update(`${params.orderId}|${params.paymentId}`)
    .digest('hex');
  return timingSafeEqualUtf8(expected, params.signature.trim().toLowerCase());
}

export function verifyCashfreeSignature(params: {
  timestamp: string;
  rawBody: string;
  signature: string;
  webhookSecret: string;
}): boolean {
  if (!params.timestamp || !params.rawBody || !params.signature || !params.webhookSecret) return false;
  const expected = crypto
    .createHmac('sha256', params.webhookSecret)
    .update(`${params.timestamp}${params.rawBody}`)
    .digest('base64');
  return timingSafeEqualUtf8(expected, params.signature.trim());
}

export function generateLicenseKey(appSlug: string): string {
  const prefix = appSlug
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 4)
    .padEnd(4, 'X');
  const chunk = () => crypto.randomBytes(2).toString('hex').toUpperCase();
  return `DP-${prefix}-${chunk()}-${chunk()}-${chunk()}`;
}
