/**
 * Ramazan Ajandası — İsteğe Bağlı Üyelik & Kişisel Kayıt API Rotaları
 * POST /api/register, /api/login, /api/recover, /api/logout
 * GET /api/agenda, PUT /api/agenda
 * DELETE /api/account
 */
import { Router } from '../utils/router.js';
import { RequestContext } from '../types/router.js';
import {
  generateRecoveryCode,
  hashSecret,
  isValidPassword,
  isValidUsername,
  normalizeRecoveryCode,
  normalizeUsername,
  randomSaltHex,
  randomTokenHex,
  sha256Hex,
  timingSafeEqualHex,
} from '../services/ramazanCrypto.js';
import {
  RAMAZAN_DEFAULT_SEASON,
  RAMAZAN_SCHEMA_VERSION,
  mergeFields,
  validateFieldDelta,
  type FieldRecord,
  type FieldValue,
} from '../services/ramazanSchema.js';

export const ramazanRouter = new Router();

const SESSION_COOKIE = 'rmz_session';
const SESSION_TTL_SEC = 60 * 60 * 24 * 30; // 30 gün
const LOCK_3_MS = 5 * 60 * 1000;
const LOCK_6_MS = 30 * 60 * 1000;

function jsonNoStore(data: unknown, status = 200, extraHeaders?: Record<string, string>): Response {
  const headers = new Headers({
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store, no-cache, must-revalidate',
    Pragma: 'no-cache',
  });
  if (extraHeaders) {
    for (const [k, v] of Object.entries(extraHeaders)) headers.set(k, v);
  }
  return new Response(JSON.stringify(data), { status, headers });
}

function buildCookie(token: string, request: Request, maxAge = SESSION_TTL_SEC): string {
  const url = new URL(request.url);
  const secure = url.protocol === 'https:' ? '; Secure' : '';
  return `${SESSION_COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`;
}

function parseCookie(request: Request, name: string): string | null {
  const header = request.headers.get('Cookie');
  if (!header) return null;
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    if (part.slice(0, idx).trim() === name) return part.slice(idx + 1).trim();
  }
  return null;
}

function verifySameOrigin(request: Request): boolean {
  const origin = request.headers.get('Origin');
  if (!origin) return true; // Aynı köken curl/test çağrıları; tarayıcı state-change isteklerinde Origin gönderir.
  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}

async function getSessionUserId(ctx: RequestContext): Promise<{ userId: string; tokenHash: string } | null> {
  const token = parseCookie(ctx.request, SESSION_COOKIE);
  if (!token || !ctx.env.DB) return null;
  const tokenHash = await sha256Hex(token);
  const row = await ctx.env.DB.prepare(
    'SELECT user_id, expires_at FROM rmz_sessions WHERE token_hash = ?'
  ).bind(tokenHash).first<{ user_id: string; expires_at: number }>();
  if (!row || row.expires_at < Date.now()) return null;
  return { userId: row.user_id, tokenHash };
}

async function createSession(ctx: RequestContext, userId: string): Promise<string> {
  const token = randomTokenHex(32);
  const tokenHash = await sha256Hex(token);
  const now = Date.now();
  await ctx.env.DB.prepare(
    'INSERT INTO rmz_sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)'
  ).bind(tokenHash, userId, now + SESSION_TTL_SEC * 1000, now).run();
  return token;
}

// POST /api/register
ramazanRouter.post('/api/register', async (ctx: RequestContext) => {
  if (!verifySameOrigin(ctx.request)) return jsonNoStore({ error: 'Geçersiz kaynak (CSRF).' }, 403);
  if (!ctx.env.DB) return jsonNoStore({ error: 'Veritabanı kullanılamıyor.' }, 503);

  const body = await ctx.request.json().catch(() => null) as { username?: string; password?: string } | null;
  const username = normalizeUsername(body?.username || '');
  const password = String(body?.password || '');

  if (!isValidUsername(username)) {
    return jsonNoStore({ error: 'Geçerli bir e-posta biçiminde kullanıcı adı giriniz.' }, 400);
  }
  if (!isValidPassword(password)) {
    return jsonNoStore({ error: 'Şifreniz en az 4 karakterden oluşmalıdır.' }, 400);
  }

  const existing = await ctx.env.DB.prepare(
    'SELECT id FROM rmz_users WHERE username_norm = ?'
  ).bind(username).first();
  if (existing) {
    return jsonNoStore({ error: 'Kayıt tamamlanamadı. Lütfen bilgilerinizi kontrol edin.' }, 409);
  }

  // Atomik 3.000 üye kontenjanı denetimi ve ayırma
  const slot = await ctx.env.DB.prepare(
    "UPDATE rmz_meta SET value = value + 1 WHERE key = 'user_count' AND value < (SELECT value FROM rmz_meta WHERE key = 'user_limit')"
  ).run();
  if (!slot.meta?.changes) {
    return jsonNoStore({ error: 'Üye kontenjanı (3.000) dolmuştur. Misafir kullanım ve indirme açıktır.' }, 403);
  }

  const userId = crypto.randomUUID();
  const passSalt = randomSaltHex(16);
  const passHash = await hashSecret(password, passSalt);
  const recoveryCode = generateRecoveryCode();
  const recoverySalt = randomSaltHex(16);
  const recoveryHash = await hashSecret(normalizeRecoveryCode(recoveryCode), recoverySalt);
  const now = Date.now();

  try {
    await ctx.env.DB.prepare(
      'INSERT INTO rmz_users (id, username_norm, pass_hash, pass_salt, recovery_hash, recovery_salt, fail_count, lock_until, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, 0, 0, ?, ?)'
    ).bind(userId, username, passHash, passSalt, recoveryHash, recoverySalt, now, now).run();
  } catch {
    await ctx.env.DB.prepare("UPDATE rmz_meta SET value = MAX(0, value - 1) WHERE key = 'user_count'").run();
    return jsonNoStore({ error: 'Kayıt tamamlanamadı. Lütfen bilgilerinizi kontrol edin.' }, 409);
  }

  const token = await createSession(ctx, userId);
  return jsonNoStore(
    { ok: true, recovery_code: recoveryCode, season: RAMAZAN_DEFAULT_SEASON },
    201,
    { 'Set-Cookie': buildCookie(token, ctx.request) }
  );
});

// POST /api/login
ramazanRouter.post('/api/login', async (ctx: RequestContext) => {
  if (!verifySameOrigin(ctx.request)) return jsonNoStore({ error: 'Geçersiz kaynak (CSRF).' }, 403);
  if (!ctx.env.DB) return jsonNoStore({ error: 'Veritabanı kullanılamıyor.' }, 503);

  const body = await ctx.request.json().catch(() => null) as { username?: string; password?: string } | null;
  const username = normalizeUsername(body?.username || '');
  const password = String(body?.password || '');
  if (!username || !password) {
    return jsonNoStore({ error: 'Kullanıcı adı veya şifre hatalı.' }, 401);
  }

  const user = await ctx.env.DB.prepare(
    'SELECT id, pass_hash, pass_salt, fail_count, lock_until FROM rmz_users WHERE username_norm = ?'
  ).bind(username).first<{ id: string; pass_hash: string; pass_salt: string; fail_count: number; lock_until: number }>();

  const now = Date.now();
  if (!user) {
    return jsonNoStore({ error: 'Kullanıcı adı veya şifre hatalı.' }, 401);
  }
  if (user.lock_until > now) {
    const waitMin = Math.ceil((user.lock_until - now) / 60000);
    return jsonNoStore({ error: `Çok fazla hatalı deneme. Lütfen ${waitMin} dakika sonra tekrar deneyin.` }, 429);
  }

  const candidate = await hashSecret(password, user.pass_salt);
  if (!timingSafeEqualHex(candidate, user.pass_hash)) {
    const nextFail = user.fail_count + 1;
    const lockUntil = nextFail >= 6 ? now + LOCK_6_MS : (nextFail >= 3 ? now + LOCK_3_MS : 0);
    await ctx.env.DB.prepare(
      'UPDATE rmz_users SET fail_count = ?, lock_until = ?, updated_at = ? WHERE id = ?'
    ).bind(nextFail, lockUntil, now, user.id).run();
    if (lockUntil > now) {
      const waitMin = Math.ceil((lockUntil - now) / 60000);
      return jsonNoStore({ error: `Çok fazla hatalı deneme. Lütfen ${waitMin} dakika bekleyin.` }, 429);
    }
    return jsonNoStore({ error: 'Kullanıcı adı veya şifre hatalı.' }, 401);
  }

  await ctx.env.DB.prepare(
    'UPDATE rmz_users SET fail_count = 0, lock_until = 0, updated_at = ? WHERE id = ?'
  ).bind(now, user.id).run();
  const token = await createSession(ctx, user.id);
  return jsonNoStore(
    { ok: true, season: RAMAZAN_DEFAULT_SEASON },
    200,
    { 'Set-Cookie': buildCookie(token, ctx.request) }
  );
});

// POST /api/recover
ramazanRouter.post('/api/recover', async (ctx: RequestContext) => {
  if (!verifySameOrigin(ctx.request)) return jsonNoStore({ error: 'Geçersiz kaynak (CSRF).' }, 403);
  if (!ctx.env.DB) return jsonNoStore({ error: 'Veritabanı kullanılamıyor.' }, 503);

  const body = await ctx.request.json().catch(() => null) as {
    username?: string;
    recovery_code?: string;
    new_password?: string;
  } | null;

  const username = normalizeUsername(body?.username || '');
  const codeNorm = normalizeRecoveryCode(body?.recovery_code || '');
  const newPassword = String(body?.new_password || '');

  if (!isValidUsername(username) || codeNorm.length < 16 || !isValidPassword(newPassword)) {
    return jsonNoStore({ error: 'Kullanıcı adı, kurtarma kodu veya yeni şifre geçersiz.' }, 400);
  }

  const user = await ctx.env.DB.prepare(
    'SELECT id, recovery_hash, recovery_salt FROM rmz_users WHERE username_norm = ?'
  ).bind(username).first<{ id: string; recovery_hash: string; recovery_salt: string }>();
  if (!user) {
    return jsonNoStore({ error: 'Bilgiler doğrulanamadı.' }, 401);
  }

  const candidate = await hashSecret(codeNorm, user.recovery_salt);
  if (!timingSafeEqualHex(candidate, user.recovery_hash)) {
    return jsonNoStore({ error: 'Bilgiler doğrulanamadı.' }, 401);
  }

  const passSalt = randomSaltHex(16);
  const passHash = await hashSecret(newPassword, passSalt);
  const nextRecovery = generateRecoveryCode();
  const nextRecoverySalt = randomSaltHex(16);
  const nextRecoveryHash = await hashSecret(normalizeRecoveryCode(nextRecovery), nextRecoverySalt);
  const now = Date.now();

  await ctx.env.DB.batch([
    ctx.env.DB.prepare(
      'UPDATE rmz_users SET pass_hash = ?, pass_salt = ?, recovery_hash = ?, recovery_salt = ?, fail_count = 0, lock_until = 0, updated_at = ? WHERE id = ?'
    ).bind(passHash, passSalt, nextRecoveryHash, nextRecoverySalt, now, user.id),
    ctx.env.DB.prepare('DELETE FROM rmz_sessions WHERE user_id = ?').bind(user.id),
  ]);

  const token = await createSession(ctx, user.id);
  return jsonNoStore(
    { ok: true, recovery_code: nextRecovery },
    200,
    { 'Set-Cookie': buildCookie(token, ctx.request) }
  );
});

// POST /api/logout
ramazanRouter.post('/api/logout', async (ctx: RequestContext) => {
  if (!verifySameOrigin(ctx.request)) return jsonNoStore({ error: 'Geçersiz kaynak (CSRF).' }, 403);
  const session = await getSessionUserId(ctx);
  if (session && ctx.env.DB) {
    await ctx.env.DB.prepare('DELETE FROM rmz_sessions WHERE token_hash = ?').bind(session.tokenHash).run();
  }
  return jsonNoStore({ ok: true }, 200, { 'Set-Cookie': buildCookie('', ctx.request, 0) });
});

// GET /api/agenda
ramazanRouter.get('/api/agenda', async (ctx: RequestContext) => {
  const session = await getSessionUserId(ctx);
  if (!session) return jsonNoStore({ error: 'Oturum gerekli.' }, 401);

  const season = new URL(ctx.request.url).searchParams.get('season') || RAMAZAN_DEFAULT_SEASON;
  const userRow = await ctx.env.DB.prepare(
    'SELECT username_norm FROM rmz_users WHERE id = ?'
  ).bind(session.userId).first<{ username_norm: string }>();
  const row = await ctx.env.DB.prepare(
    'SELECT season, revision, location_id, bookmark, completed_days_json, fields_json FROM rmz_agendas WHERE user_id = ? AND season = ?'
  ).bind(session.userId, season).first<{
    season: string;
    revision: number;
    location_id: string;
    bookmark: number;
    completed_days_json: string;
    fields_json: string;
  }>();

  if (!row) {
    return jsonNoStore({
      schema_version: RAMAZAN_SCHEMA_VERSION,
      username: userRow?.username_norm || '',
      season,
      revision: 0,
      location_id: '',
      bookmark: 1,
      completed_days: [],
      fields: {},
    });
  }

  return jsonNoStore({
    schema_version: RAMAZAN_SCHEMA_VERSION,
    username: userRow?.username_norm || '',
    season: row.season,
    revision: row.revision,
    location_id: row.location_id,
    bookmark: row.bookmark,
    completed_days: JSON.parse(row.completed_days_json || '[]'),
    fields: JSON.parse(row.fields_json || '{}'),
  });
});

// PUT /api/agenda
ramazanRouter.put('/api/agenda', async (ctx: RequestContext) => {
  if (!verifySameOrigin(ctx.request)) return jsonNoStore({ error: 'Geçersiz kaynak (CSRF).' }, 403);
  const session = await getSessionUserId(ctx);
  if (!session) return jsonNoStore({ error: 'Oturum gerekli.' }, 401);

  const body = await ctx.request.json().catch(() => null) as {
    season?: string;
    revision?: number;
    location_id?: string;
    bookmark?: number;
    completed_days?: number[];
    client_op_id?: string;
    fields?: unknown;
    base_values?: Record<string, FieldValue | null>;
  } | null;

  const season = body?.season || RAMAZAN_DEFAULT_SEASON;
  const validated = validateFieldDelta(body?.fields ?? {});
  if (!validated.ok) return jsonNoStore({ error: validated.error }, 400);

  const row = await ctx.env.DB.prepare(
    'SELECT revision, location_id, bookmark, completed_days_json, fields_json, last_op_id FROM rmz_agendas WHERE user_id = ? AND season = ?'
  ).bind(session.userId, season).first<{
    revision: number;
    location_id: string;
    bookmark: number;
    completed_days_json: string;
    fields_json: string;
    last_op_id: string;
  }>();

  const opId = typeof body?.client_op_id === 'string' ? body.client_op_id.slice(0, 64) : '';
  if (row && opId && row.last_op_id === opId) {
    return jsonNoStore({ ok: true, idempotent: true, revision: row.revision });
  }

  const serverFields: FieldRecord = row ? JSON.parse(row.fields_json || '{}') : {};
  const isStale = Boolean(row && typeof body?.revision === 'number' && body.revision < row.revision);
  const { merged, conflicts } = mergeFields(serverFields, validated.delta, isStale ? body?.base_values : undefined);

  if (conflicts.length > 0) {
    return jsonNoStore({
      error: 'Aynı alanda çatışma oluştu.',
      revision: row?.revision ?? 0,
      conflicts,
    }, 409);
  }

  const nextRev = (row?.revision ?? 0) + 1;
  const locId = typeof body?.location_id === 'string' ? body.location_id.slice(0, 32) : (row?.location_id ?? '');
  const bookmark = typeof body?.bookmark === 'number' ? Math.max(1, Math.min(52, Math.trunc(body.bookmark))) : (row?.bookmark ?? 1);
  const completed = Array.isArray(body?.completed_days)
    ? body.completed_days.filter((n) => Number.isInteger(n) && n >= 1 && n <= 30)
    : JSON.parse(row?.completed_days_json || '[]');
  const now = Date.now();

  await ctx.env.DB.prepare(
    `INSERT INTO rmz_agendas (user_id, season, revision, location_id, bookmark, completed_days_json, fields_json, last_op_id, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(user_id, season) DO UPDATE SET
       revision = excluded.revision,
       location_id = excluded.location_id,
       bookmark = excluded.bookmark,
       completed_days_json = excluded.completed_days_json,
       fields_json = excluded.fields_json,
       last_op_id = excluded.last_op_id,
       updated_at = excluded.updated_at`
  ).bind(
    session.userId,
    season,
    nextRev,
    locId,
    bookmark,
    JSON.stringify(completed),
    JSON.stringify(merged),
    opId,
    now
  ).run();

  return jsonNoStore({ ok: true, revision: nextRev });
});

// DELETE /api/account
ramazanRouter.delete('/api/account', async (ctx: RequestContext) => {
  if (!verifySameOrigin(ctx.request)) return jsonNoStore({ error: 'Geçersiz kaynak (CSRF).' }, 403);
  const session = await getSessionUserId(ctx);
  if (!session) return jsonNoStore({ error: 'Oturum gerekli.' }, 401);

  await ctx.env.DB.batch([
    ctx.env.DB.prepare('DELETE FROM rmz_agendas WHERE user_id = ?').bind(session.userId),
    ctx.env.DB.prepare('DELETE FROM rmz_sessions WHERE user_id = ?').bind(session.userId),
    ctx.env.DB.prepare('DELETE FROM rmz_users WHERE id = ?').bind(session.userId),
    ctx.env.DB.prepare("UPDATE rmz_meta SET value = MAX(0, value - 1) WHERE key = 'user_count'"),
  ]);

  return jsonNoStore({ ok: true }, 200, { 'Set-Cookie': buildCookie('', ctx.request, 0) });
});
