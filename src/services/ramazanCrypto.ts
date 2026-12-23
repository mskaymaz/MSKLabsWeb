/**
 * Ramazan Ajandası — Web Crypto yardımcıları (PBKDF2-SHA256, CSPRNG kurtarma kodu, sabit zamanlı karşılaştırma).
 * Hiçbir ham parola, kurtarma kodu veya oturum belirteci loglanmaz.
 */

const enc = new TextEncoder();
const PBKDF2_ITERS = 100000;
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function bytesToHex(bytes: Uint8Array): string {
  let out = '';
  for (let i = 0; i < bytes.length; i++) {
    out += bytes[i].toString(16).padStart(2, '0');
  }
  return out;
}

export function hexToBytes(hex: string): Uint8Array {
  const clean = hex.length % 2 === 0 ? hex : '0' + hex;
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

export function randomSaltHex(byteLen = 16): string {
  const b = new Uint8Array(byteLen);
  crypto.getRandomValues(b);
  return bytesToHex(b);
}

export function randomTokenHex(byteLen = 32): string {
  const b = new Uint8Array(byteLen);
  crypto.getRandomValues(b);
  return bytesToHex(b);
}

export function generateRecoveryCode(): string {
  const b = new Uint8Array(16);
  crypto.getRandomValues(b);
  let raw = '';
  for (let i = 0; i < 16; i++) {
    raw += ALPHABET[b[i] % ALPHABET.length];
  }
  return `${raw.slice(0, 4)}-${raw.slice(4, 8)}-${raw.slice(8, 12)}-${raw.slice(12, 16)}`;
}

export function normalizeRecoveryCode(code: string): string {
  return String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
}

export function normalizeUsername(username: string): string {
  return String(username || '').trim().toLowerCase();
}

export function isValidUsername(username: string): boolean {
  const norm = normalizeUsername(username);
  return norm.length >= 5 && norm.length <= 160 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(norm);
}

export function isValidPassword(password: string): boolean {
  return typeof password === 'string' && [...password].length >= 4 && password.length <= 256;
}

export async function sha256Hex(value: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', enc.encode(value));
  return bytesToHex(new Uint8Array(digest));
}

export async function hashSecret(secret: string, saltHex: string): Promise<string> {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: hexToBytes(saltHex) as BufferSource, iterations: PBKDF2_ITERS },
    key,
    256
  );
  return bytesToHex(new Uint8Array(bits));
}

export function timingSafeEqualHex(a: string, b: string): boolean {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}
