export type LicenseDbStatus = 'active' | 'expired' | 'revoked';

export interface LicenseRecordInput {
  license_key: string;
  app_slug: string;
  status: LicenseDbStatus;
  remaining_credits: number;
  expires_at: Date | string | null;
}

export interface LicenseEvaluationResult {
  valid: boolean;
  status: LicenseDbStatus;
  app_slug: string;
  remaining_credits: number;
  expires_at: string | null;
  reason: string;
}

export function evaluateLicenseRecord(
  record: LicenseRecordInput,
  now: Date = new Date()
): LicenseEvaluationResult {
  const expiryDate = record.expires_at ? new Date(record.expires_at) : null;
  const expiryIso =
    expiryDate && !Number.isNaN(expiryDate.getTime()) ? expiryDate.toISOString() : null;

  if (record.status === 'revoked') {
    return {
      valid: false,
      status: 'revoked',
      app_slug: record.app_slug,
      remaining_credits: Math.max(0, record.remaining_credits),
      expires_at: expiryIso,
      reason: 'This license key has been revoked by DreamPixel Technology.',
    };
  }

  if (record.status === 'expired' || (expiryDate && expiryDate.getTime() <= now.getTime())) {
    return {
      valid: false,
      status: 'expired',
      app_slug: record.app_slug,
      remaining_credits: Math.max(0, record.remaining_credits),
      expires_at: expiryIso,
      reason: 'This license key has expired. Renew your plan to continue.',
    };
  }

  return {
    valid: true,
    status: 'active',
    app_slug: record.app_slug,
    remaining_credits: Math.max(0, record.remaining_credits),
    expires_at: expiryIso,
    reason: 'License is active and verified.',
  };
}
