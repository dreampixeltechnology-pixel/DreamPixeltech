import crypto from 'node:crypto';
import {
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

export type R2ImageFolder = 'blog' | 'shop' | 'vendors';

export const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/webp',
  'image/jpeg',
  'image/png',
]);

export const MAX_IMAGE_UPLOAD_BYTES = 2 * 1024 * 1024; // 2 MB strict ceiling

const MIME_TO_EXTENSION: Record<string, string> = {
  'image/webp': 'webp',
  'image/jpeg': 'jpg',
  'image/png': 'png',
};

export class StorageUnavailableError extends Error {
  public readonly statusCode = 503;

  constructor(message: string) {
    super(message);
    this.name = 'StorageUnavailableError';
  }
}

export class StorageValidationError extends Error {
  public readonly statusCode = 400;

  constructor(message: string) {
    super(message);
    this.name = 'StorageValidationError';
  }
}

interface R2Config {
  accountId: string;
  accessKeyId: string;
  secretAccessKey: string;
  bucketName: string;
  publicUrl: string;
}

function getR2Config(): R2Config | null {
  const accountId = process.env.R2_ACCOUNT_ID?.trim();
  const accessKeyId = process.env.R2_ACCESS_KEY_ID?.trim();
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY?.trim();
  const bucketName = process.env.R2_BUCKET_NAME?.trim();
  const publicUrl = (process.env.R2_PUBLIC_URL?.trim() || '').replace(/\/+$/, '');

  if (
    !accountId ||
    !accessKeyId ||
    !secretAccessKey ||
    !bucketName ||
    !publicUrl ||
    accountId.startsWith('YOUR_') ||
    accessKeyId.startsWith('YOUR_')
  ) {
    return null;
  }

  return { accountId, accessKeyId, secretAccessKey, bucketName, publicUrl };
}

export function isR2Configured(): boolean {
  return getR2Config() !== null;
}

function createR2Client(config: R2Config): S3Client {
  return new S3Client({
    region: 'auto',
    endpoint: `https://${config.accountId}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: config.accessKeyId,
      secretAccessKey: config.secretAccessKey,
    },
  });
}

export function validateImageUpload(params: {
  contentType: string;
  sizeBytes: number;
  folder: string;
}): { ok: true; folder: R2ImageFolder; extension: string } | { ok: false; error: string } {
  const allowedFolders = new Set<R2ImageFolder>(['blog', 'shop', 'vendors']);
  if (!allowedFolders.has(params.folder as R2ImageFolder)) {
    return { ok: false, error: 'Upload folder must be blog, shop, or vendors.' };
  }
  const normalizedType = params.contentType.trim().toLowerCase();
  if (!ALLOWED_IMAGE_MIME_TYPES.has(normalizedType)) {
    return { ok: false, error: 'Only image/webp, image/jpeg, and image/png files are allowed.' };
  }
  if (!Number.isFinite(params.sizeBytes) || params.sizeBytes <= 0) {
    return { ok: false, error: 'Uploaded image file is empty.' };
  }
  if (params.sizeBytes > MAX_IMAGE_UPLOAD_BYTES) {
    return { ok: false, error: 'Image size exceeds the 2 MB upload limit.' };
  }
  return {
    ok: true,
    folder: params.folder as R2ImageFolder,
    extension: MIME_TO_EXTENSION[normalizedType] || 'webp',
  };
}

/**
 * Extract the safe R2 object key strictly when publicUrl belongs to our configured R2_PUBLIC_URL.
 * Pure helper exported for unit testing.
 */
export function extractR2KeyFromPublicUrl(publicUrl: string, configuredBaseUrl: string): string | null {
  if (!publicUrl || !configuredBaseUrl) return null;
  if (publicUrl.includes('..') || /%2e/i.test(publicUrl) || publicUrl.includes('\\')) {
    return null;
  }
  try {
    const base = new URL(configuredBaseUrl);
    const target = new URL(publicUrl);
    if (target.protocol !== 'https:' && target.protocol !== 'http:') return null;
    if (target.origin !== base.origin) return null;

    const basePath = base.pathname.replace(/\/+$/, '');
    const rawKey = decodeURIComponent(target.pathname);
    if (basePath && !rawKey.startsWith(`${basePath}/`)) return null;

    const stripped = (basePath ? rawKey.slice(basePath.length + 1) : rawKey.replace(/^\/+/, '')).trim();
    if (!stripped || stripped.includes('..') || stripped.startsWith('/') || stripped.includes('\\')) {
      return null;
    }
    if (!/^(blog|shop|vendors)\/[A-Za-z0-9._-]+$/.test(stripped)) {
      return null;
    }
    return stripped;
  } catch {
    return null;
  }
}

export async function uploadImageToR2(params: {
  buffer: Buffer;
  contentType: string;
  folder: R2ImageFolder;
}): Promise<{ publicUrl: string; key: string }> {
  const validation = validateImageUpload({
    contentType: params.contentType,
    sizeBytes: params.buffer.byteLength,
    folder: params.folder,
  });
  if (!validation.ok) {
    throw new StorageValidationError(validation.error);
  }

  const config = getR2Config();
  if (!config) {
    throw new StorageUnavailableError(
      'Cloudflare R2 storage is not configured. Set R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET_NAME, and R2_PUBLIC_URL.'
    );
  }

  const key = `${validation.folder}/${Date.now()}-${crypto.randomUUID()}.${validation.extension}`;
  const client = createR2Client(config);

  await client.send(
    new PutObjectCommand({
      Bucket: config.bucketName,
      Key: key,
      Body: params.buffer,
      ContentType: params.contentType,
      CacheControl: 'public, max-age=31536000, immutable',
    })
  );

  return {
    key,
    publicUrl: `${config.publicUrl}/${key}`,
  };
}

/**
 * Deletes an uploaded dynamic image from Cloudflare R2 given its stored public URL.
 * Safely no-ops if URL is null/empty or does not match the configured R2_PUBLIC_URL host.
 */
export async function deleteFromR2(publicUrl: string | null | undefined): Promise<boolean> {
  if (!publicUrl) return false;
  const config = getR2Config();
  if (!config) return false;

  const key = extractR2KeyFromPublicUrl(publicUrl, config.publicUrl);
  if (!key) return false;

  try {
    const client = createR2Client(config);
    await client.send(
      new DeleteObjectCommand({
        Bucket: config.bucketName,
        Key: key,
      })
    );
    return true;
  } catch (err) {
    console.error('[r2] deleteFromR2 failed:', {
      code: (err as { name?: string })?.name ?? 'UNKNOWN',
    });
    return false;
  }
}

export async function getSignedR2DownloadUrl(
  key: string,
  expiresInSeconds = 300
): Promise<string> {
  const config = getR2Config();
  if (!config) {
    throw new StorageUnavailableError('Cloudflare R2 storage is not configured for downloads.');
  }
  if (!key || key.includes('..') || key.startsWith('/')) {
    throw new StorageValidationError('Invalid storage object key.');
  }
  const client = createR2Client(config);
  const command = new GetObjectCommand({
    Bucket: config.bucketName,
    Key: key,
  });
  return getSignedUrl(client, command, {
    expiresIn: Math.min(Math.max(expiresInSeconds, 60), 3600),
  });
}
