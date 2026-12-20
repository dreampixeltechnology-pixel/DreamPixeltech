import { NextRequest, NextResponse } from 'next/server';
import type { RowDataPacket } from 'mysql2/promise';
import { DatabaseUnavailableError, dbExecute, dbQuery } from '@/lib/db';
import { evaluateLicenseRecord, type LicenseDbStatus } from '@/lib/license-logic';
import { licenseVerifySchema } from '@/lib/validation';

interface LicenseRow extends RowDataPacket {
  id: number;
  license_key: string;
  app_slug: string;
  status: LicenseDbStatus;
  remaining_credits: number;
  expires_at: Date | null;
}

const ALLOWED_SUBDOMAIN_ORIGINS = new Set([
  'https://idcard.dreampixeltechnology.in',
  'https://admit.dreampixeltechnology.in',
  'https://cert.dreampixeltechnology.in',
  'https://dreampixeltechnology.in',
]);

function buildCorsHeaders(origin: string | null): Record<string, string> {
  if (origin && ALLOWED_SUBDOMAIN_ORIGINS.has(origin)) {
    return {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      Vary: 'Origin',
    };
  }
  return {};
}

export async function OPTIONS(req: NextRequest) {
  return new NextResponse(null, { status: 204, headers: buildCorsHeaders(req.headers.get('origin')) });
}

export async function POST(req: NextRequest) {
  const corsHeaders = buildCorsHeaders(req.headers.get('origin'));
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ valid: false, error: 'Invalid JSON request body.' }, { status: 400, headers: corsHeaders });
  }

  const parsed = licenseVerifySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { valid: false, error: 'Both license_key and app_slug are required.', fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400, headers: corsHeaders }
    );
  }

  try {
    const rows = await dbQuery<LicenseRow[]>(
      `SELECT id, license_key, app_slug, status, remaining_credits, expires_at
       FROM licenses WHERE license_key = ? AND app_slug = ? LIMIT 1`,
      [parsed.data.license_key.toUpperCase(), parsed.data.app_slug]
    );
    const record = rows[0];
    if (!record) {
      return NextResponse.json(
        { valid: false, status: 'not_found', app_slug: parsed.data.app_slug, remaining_credits: 0, expires_at: null, reason: 'License key not found.' },
        { status: 404, headers: corsHeaders }
      );
    }
    const evaluation = evaluateLicenseRecord(record);
    try {
      await dbExecute('UPDATE licenses SET last_verified_at = NOW() WHERE id = ?', [record.id]);
    } catch {
      // Non-fatal metadata update
    }
    return NextResponse.json(evaluation, { status: evaluation.valid ? 200 : 403, headers: corsHeaders });
  } catch (err) {
    if (err instanceof DatabaseUnavailableError) {
      return NextResponse.json({ valid: false, error: err.message, code: err.code }, { status: 503, headers: corsHeaders });
    }
    return NextResponse.json({ valid: false, error: 'License verification unavailable.' }, { status: 500, headers: corsHeaders });
  }
}
