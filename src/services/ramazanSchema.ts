/**
 * Ramazan Ajandası — 2.623 ortak data-field anahtar doğrulaması ve çatışma birleştirme.
 */
import schemaJson from '../../ramazan/data/field-schema.json';

type FieldDef = { t: 'b' } | { t: 's'; m: number };
type FieldMap = Record<string, FieldDef>;

const SCHEMA_FIELDS = (schemaJson as unknown as { fields: FieldMap }).fields;

export const RAMAZAN_SCHEMA_VERSION = 1;
export const RAMAZAN_DEFAULT_SEASON = '2027-1448';

export type FieldValue = boolean | string;
export type FieldRecord = Record<string, FieldValue>;
export type FieldConflict = { key: string; server: FieldValue | null; client: FieldValue | null };

export function validateFieldDelta(raw: unknown): { ok: true; delta: Record<string, FieldValue | null> } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ok: false, error: 'Geçersiz fields nesnesi.' };
  }
  const delta: Record<string, FieldValue | null> = {};
  const entries = Object.entries(raw as Record<string, unknown>);
  if (entries.length > 2623) {
    return { ok: false, error: 'Çok fazla alan gönderildi.' };
  }

  for (const [key, value] of entries) {
    const def = SCHEMA_FIELDS[key];
    if (!def) {
      return { ok: false, error: `Bilinmeyen alan anahtarı: ${key}` };
    }
    if (value === null) {
      delta[key] = null;
      continue;
    }
    if (def.t === 'b') {
      if (typeof value !== 'boolean') {
        return { ok: false, error: `Boolean bekleniyor: ${key}` };
      }
      delta[key] = value ? true : null; // false = silme anlamı taşır
    } else {
      if (typeof value !== 'string') {
        return { ok: false, error: `Metin bekleniyor: ${key}` };
      }
      if (value.length > def.m) {
        return { ok: false, error: `Metin sınırı aşıldı (${def.m}): ${key}` };
      }
      delta[key] = value === '' ? null : value; // boş metin = silme anlamı taşır
    }
  }

  return { ok: true, delta };
}

export function mergeFields(
  serverFields: FieldRecord,
  delta: Record<string, FieldValue | null>,
  baseValues?: Record<string, FieldValue | null>
): { merged: FieldRecord; conflicts: FieldConflict[] } {
  const merged: FieldRecord = { ...serverFields };
  const conflicts: FieldConflict[] = [];

  for (const [key, nextVal] of Object.entries(delta)) {
    const currentServer = Object.prototype.hasOwnProperty.call(serverFields, key) ? serverFields[key] : null;
    if (baseValues && Object.prototype.hasOwnProperty.call(baseValues, key)) {
      const baseVal = baseValues[key] ?? null;
      if (currentServer !== baseVal && currentServer !== nextVal) {
        conflicts.push({ key, server: currentServer, client: nextVal });
        continue;
      }
    }
    if (nextVal === null) delete merged[key];
    else merged[key] = nextVal;
  }

  return { merged, conflicts };
}
