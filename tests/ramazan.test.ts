import { describe, it, expect } from 'vitest';
import {
  generateRecoveryCode,
  hashSecret,
  isValidPassword,
  isValidUsername,
  normalizeRecoveryCode,
  randomSaltHex,
  timingSafeEqualHex,
} from '../src/services/ramazanCrypto.js';
import { mergeFields, validateFieldDelta } from '../src/services/ramazanSchema.js';

describe('Ramazan Ajandası — Auth & Crypto', () => {
  it('accepts 4+ char passwords including Turkish chars and spaces', () => {
    expect(isValidPassword('ab1')).toBe(false);
    expect(isValidPassword('ğüşi')).toBe(true);
    expect(isValidPassword('bir iki')).toBe(true);
    expect(isValidPassword('1234')).toBe(true);
  });

  it('validates email-format usernames', () => {
    expect(isValidUsername('user@example.com')).toBe(true);
    expect(isValidUsername('not-an-email')).toBe(false);
  });

  it('generates and normalizes 16-char recovery codes', () => {
    const code = generateRecoveryCode();
    expect(code).toMatch(/^[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/);
    expect(normalizeRecoveryCode(code.toLowerCase())).toHaveLength(16);
  });

  it('hashes and verifies secrets with PBKDF2-SHA256', async () => {
    const salt = randomSaltHex(16);
    const h1 = await hashSecret('Ramazan 2027 ğüşıöç', salt);
    const h2 = await hashSecret('Ramazan 2027 ğüşıöç', salt);
    const h3 = await hashSecret('wrong', salt);
    expect(timingSafeEqualHex(h1, h2)).toBe(true);
    expect(timingSafeEqualHex(h1, h3)).toBe(false);
  });
});

describe('Ramazan Ajandası — 2,623 Field Schema & Merge', () => {
  it('accepts valid keys and converts false/empty to deletions', () => {
    const r = validateFieldDelta({
      'day.01.worship.fajr': true,
      'day.02.worship.fajr': false,
      'cover.01.text': 'Ayşe',
      'intro.01.text': '',
    });
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.delta['day.01.worship.fajr']).toBe(true);
      expect(r.delta['day.02.worship.fajr']).toBeNull();
      expect(r.delta['cover.01.text']).toBe('Ayşe');
      expect(r.delta['intro.01.text']).toBeNull();
    }
  });

  it('rejects unknown keys and type mismatches', () => {
    expect(validateFieldDelta({ 'unknown.key': true }).ok).toBe(false);
    expect(validateFieldDelta({ 'day.01.worship.fajr': 'yes' }).ok).toBe(false);
    expect(validateFieldDelta({ 'cover.01.text': true }).ok).toBe(false);
  });

  it('merges disjoint fields and flags same-field conflicts', () => {
    const server = { 'cover.01.text': 'Sunucu', 'day.01.worship.fajr': true };
    const disjoint = mergeFields(server, { 'intro.01.text': 'Niyet' }, { 'intro.01.text': null });
    expect(disjoint.conflicts).toHaveLength(0);
    expect(disjoint.merged['intro.01.text']).toBe('Niyet');

    const conflict = mergeFields(server, { 'cover.01.text': 'İstemci' }, { 'cover.01.text': 'Eski' });
    expect(conflict.conflicts).toHaveLength(1);
    expect(conflict.conflicts[0]).toEqual({ key: 'cover.01.text', server: 'Sunucu', client: 'İstemci' });
  });
});
