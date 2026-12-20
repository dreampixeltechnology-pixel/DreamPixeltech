import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { hashPassword, verifyPassword } from './password';
import {
  generateLicenseKey,
  verifyCashfreeSignature,
  verifyRazorpaySignature,
} from './payment-signatures';
import { evaluateLicenseRecord } from './license-logic';
import { extractR2KeyFromPublicUrl, validateImageUpload } from './storage';
import {
  inquirySchema,
  isValidSlug,
  licenseVerifySchema,
  sanitizeExternalUrl,
} from './validation';

test('scrypt password hashing verifies matching password and rejects wrong password', () => {
  const hash = hashPassword('DreamPixel#2026');
  assert.ok(hash.startsWith('scrypt$'));
  assert.equal(verifyPassword('DreamPixel#2026', hash), true);
  assert.equal(verifyPassword('WrongPassword!', hash), false);
});

test('Hybrid R2 upload validation enforces MIME allowlist, folders, and 2 MB cap', () => {
  assert.equal(
    validateImageUpload({ contentType: 'image/webp', sizeBytes: 512_000, folder: 'blog' }).ok,
    true
  );
  assert.equal(
    validateImageUpload({ contentType: 'image/svg+xml', sizeBytes: 1200, folder: 'shop' }).ok,
    false
  );
  assert.equal(
    validateImageUpload({ contentType: 'image/png', sizeBytes: 3 * 1024 * 1024, folder: 'shop' }).ok,
    false
  );
  assert.equal(
    validateImageUpload({ contentType: 'image/jpeg', sizeBytes: 100_000, folder: 'secrets' }).ok,
    false
  );
});

test('extractR2KeyFromPublicUrl safely parses matching bucket origin and rejects foreign hosts', () => {
  const base = 'https://cdn.dreampixeltechnology.in';
  assert.equal(
    extractR2KeyFromPublicUrl('https://cdn.dreampixeltechnology.in/blog/1234-abc.webp', base),
    'blog/1234-abc.webp'
  );
  assert.equal(
    extractR2KeyFromPublicUrl('https://evil.example.com/blog/1234-abc.webp', base),
    null
  );
  assert.equal(
    extractR2KeyFromPublicUrl('https://cdn.dreampixeltechnology.in/../secret.key', base),
    null
  );
});

test('Razorpay and Cashfree HMAC-SHA256 verification detect tampering', () => {
  const rzpSecret = 'rzp_test_key_secret';
  const rzpSig = crypto.createHmac('sha256', rzpSecret).update('ord_1|pay_1').digest('hex');
  assert.equal(
    verifyRazorpaySignature({ orderId: 'ord_1', paymentId: 'pay_1', signature: rzpSig, keySecret: rzpSecret }),
    true
  );
  assert.equal(
    verifyRazorpaySignature({ orderId: 'ord_1', paymentId: 'pay_2', signature: rzpSig, keySecret: rzpSecret }),
    false
  );

  const cfSecret = 'cf_wh_secret';
  const rawBody = '{"order_id":"DPO-1"}';
  const cfSig = crypto.createHmac('sha256', cfSecret).update(`1766240000${rawBody}`).digest('base64');
  assert.equal(
    verifyCashfreeSignature({ timestamp: '1766240000', rawBody, signature: cfSig, webhookSecret: cfSecret }),
    true
  );
  assert.equal(
    verifyCashfreeSignature({ timestamp: '1766240001', rawBody, signature: cfSig, webhookSecret: cfSecret }),
    false
  );
});

test('license key generator and evaluator handle active, expired, and revoked states', () => {
  assert.match(generateLicenseKey('idcard-maker'), /^DP-IDCA-[A-F0-9]{4}-[A-F0-9]{4}-[A-F0-9]{4}$/);
  const now = new Date('2026-12-20T12:00:00Z');
  assert.equal(
    evaluateLicenseRecord(
      { license_key: 'DP-IDCA-1111-2222-3333', app_slug: 'idcard-maker', status: 'active', remaining_credits: 50, expires_at: '2027-01-01T00:00:00Z' },
      now
    ).valid,
    true
  );
  assert.equal(
    evaluateLicenseRecord(
      { license_key: 'DP-IDCA-1111-2222-3334', app_slug: 'idcard-maker', status: 'active', remaining_credits: 50, expires_at: '2026-01-01T00:00:00Z' },
      now
    ).status,
    'expired'
  );
  assert.equal(
    evaluateLicenseRecord(
      { license_key: 'DP-IDCA-1111-2222-3335', app_slug: 'idcard-maker', status: 'revoked', remaining_credits: 10, expires_at: null },
      now
    ).status,
    'revoked'
  );
});

test('validation helpers accept valid records and reject unsafe URLs/slugs', () => {
  assert.equal(isValidSlug('passport-psd-pack'), true);
  assert.equal(isValidSlug('../env'), false);
  assert.equal(sanitizeExternalUrl('javascript:alert(1)'), null);
  assert.equal(
    inquirySchema.safeParse({
      name: 'Rajesh Verma',
      email: 'rajesh@example.in',
      phone: '+91 9876543210',
      serviceType: 'website_development',
      message: 'We need a mobile-first Next.js business website for our agency.',
    }).success,
    true
  );
  assert.equal(
    licenseVerifySchema.safeParse({ license_key: 'drop table;', app_slug: 'INVALID' }).success,
    false
  );
});
