import crypto from 'node:crypto';

const SCRYPT_KEY_LENGTH = 64;

export function hashPassword(plainPassword: string): string {
  if (!plainPassword || plainPassword.length < 8) {
    throw new Error('Password must be at least 8 characters long.');
  }
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(plainPassword, salt, SCRYPT_KEY_LENGTH).toString('hex');
  return `scrypt$${salt}$${derived}`;
}

export function verifyPassword(plainPassword: string, storedHash: string): boolean {
  if (!plainPassword || !storedHash) return false;
  const parts = storedHash.split('$');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return false;
  const [, salt, originalHex] = parts;
  if (!salt || !originalHex) return false;
  try {
    const original = Buffer.from(originalHex, 'hex');
    const derived = crypto.scryptSync(plainPassword, salt, original.length);
    if (original.length !== derived.length) return false;
    return crypto.timingSafeEqual(original, derived);
  } catch {
    return false;
  }
}
