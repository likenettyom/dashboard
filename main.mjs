import { randomBytes } from 'node:crypto';
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { openDatabase, faculties, years, id, token, digest, emailFrom, validEmail, validPassword, publicAccount } from './database.mjs';
import { passwordHash, passwordMatches } from './password.mjs';

const publicOrigin = process.env.ELAN_PUBLIC_ORIGIN ? new URL(process.env.ELAN_PUBLIC_ORIGIN).origin : '';
if (process.env.NODE_ENV === 'production' && !publicOrigin.startsWith('https://')) {
  throw new Error('Set ELAN_PUBLIC_ORIGIN to the public HTTPS origin in production.');
}
process.umask(0o077);
const db = openDatabase();
const index = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const standaloneSession = '<script type="application/json" id="elan-session">null</script>';
if (!index.includes(standaloneSession)) throw new Error('Missing session element in index.html');

const secureCookie = publicOrigin.startsWith('https://');
const cookieName = secureCookie ? '__Host-elan-session' : 'elan-session';
const cookieOptions = `Path=/; HttpOnly; SameSite=Lax${secureCookie ? '; Secure' : ''}`;
const contentTypes = {
  js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8',
  png: 'image/png', webmanifest: 'application/manifest+json',
};

function respond(res, status, data) {
  res.writeHead(status, {'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store'});
  res.end(JSON.stringify(data));
}

function sessionToken(req) {
  return (req.headers.cookie || '').match(new RegExp('(?:^|;\\s*)' + cookieName + '=([\\w-]{43})(?=;|$)'))?.[1];
}

function accountFor(req) {
  const value = sessionToken(req);
  if (!value) return null;
  return db.prepare(`
    SELECT a.* FROM accounts a JOIN sessions s ON s.account_id=a.id
    WHERE s.token_hash=? AND s.expires_at>?
  `).get(digest(value), Date.now()) || null;
}

function hasSameOrigin(req) {
  try {
    const origin = new URL(req.headers.origin);
    return publicOrigin ? origin.origin === publicOrigin :
      ['http:', 'https:'].includes(origin.protocol) && origin.host === req.headers.host;
  } catch {
    return false;
  }
}

const attempts = new Map();
function takeAttempt(key, maximum) {
  const now = Date.now();
  if (attempts.size >= 4096) {
    for (const [item, record] of attempts) if (record.ends <= now) attempts.delete(item);
    if (attempts.size >= 4096 && !attempts.has(key)) return false;
  }
  let record = attempts.get(key);
  if (!record || record.ends <= now) {
    record = {count: 0, ends: now + 15 * 60 * 1000};
    attempts.set(key, record);
  }
  record.count += 1;
  return record.count <= maximum;
}

async function readJson(req) {
  if (!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type'] || '')) return null;
  const chunks = [];
  let bytes = 0;
  for await (const chunk of req.iterator({destroyOnReturn: false})) {
    bytes += chunk.length;
    if (bytes > 8192) return null;
    chunks.push(chunk);
  }
  try {
    const data = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    return data && typeof data === 'object' && !Array.isArray(data) ? data : null;
  } catch {
    return null;
  }
}

function issueSession(res, account) {
  const value = token();
  const maxAge = account.role === 'admin' ? 8 * 60 * 60 : 7 * 24 * 60 * 60;
  const now = Date.now();
  db.prepare('DELETE FROM sessions WHERE expires_at <= ?').run(now);
  const result = db.prepare(`
    INSERT INTO sessions (token_hash, account_id, expires_at)
    SELECT ?, id, ? FROM accounts WHERE id=? AND password_hash=?
  `).run(digest(value), now + maxAge * 1000, account.id, account.password_hash);
  if (!result.changes) return respond(res, 401, {error: 'credentials'});
  res.setHeader('Set-Cookie', `${cookieName}=${value}; Max-Age=${maxAge}; ${cookieOptions}`);
  respond(res, 200, {account: publicAccount(account)});
}

function revokeSession(req, res) {
  const value = sessionToken(req);
  if (value) db.prepare('DELETE FROM sessions WHERE token_hash=?').run(digest(value));
  res.setHeader('Set-Cookie', `${cookieName}=; Max-Age=0; ${cookieOptions}`);
}

function newRecoveryCode() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const code = Array.from(randomBytes(16), byte => alphabet[byte & 31]).join('');
  return code.match(/.{4}/g).join('-');
}
const recoveryDigest = code => digest(code.replace(/[\s-]/g, '').toUpperCase());

async function api(req, res, url) {
  const path = url.pathname;
  if (path === '/api/admin/students' && req.method === 'GET') {
    const account = accountFor(req);
    if (!account) return respond(res, 401, {error: 'credentials'});
    if (account.role !== 'admin') return respond(res, 403, {error: 'forbidden'});
    const offset = Number(url.searchParams.get('offset') ?? 0);
    if (!Number.isSafeInteger(offset) || offset < 0) return respond(res, 400, {error: 'form'});
    const rows = db.prepare(`
      SELECT email, faculty_id AS facultyId, academic_year AS year, created_at AS createdAt
      FROM accounts WHERE role='student' ORDER BY created_at DESC, id LIMIT 51 OFFSET ?
    `).all(offset);
    return respond(res, 200, {students: rows.slice(0, 50), hasMore: rows.length > 50});
  }

  const actions = ['/api/login', '/api/register', '/api/reset', '/api/logout'];
  if (!actions.includes(path)) return respond(res, 404, {error: 'missing'});
  if (req.method !== 'POST') return respond(res, 405, {error: 'method'});
  if (!hasSameOrigin(req)) return respond(res, 403, {error: 'forbidden'});
  if (path === '/api/logout') {
    revokeSession(req, res);
    return respond(res, 200, {});
  }
  if (!takeAttempt('address:' + req.socket.remoteAddress, 160)) return respond(res, 429, {error: 'rate'});
  const fields = await readJson(req);
  const email = emailFrom(fields?.email);
  const password = fields?.password;
  if (!validEmail(email) || typeof password !== 'string' || !password.length || password.length > 128) {
    return respond(res, 400, {error: 'form'});
  }
  if (!takeAttempt(path + ':' + email, 12)) return respond(res, 429, {error: 'rate'});
  const account = db.prepare('SELECT * FROM accounts WHERE email=?').get(email);

  if (path === '/api/login') {
    if (!(await passwordMatches(password, account?.password_hash))) {
      return respond(res, 401, {error: 'credentials'});
    }
    revokeSession(req, res);
    return issueSession(res, account);
  }

  if (!validPassword(password)) return respond(res, 400, {error: 'password'});
  if (path === '/api/register') {
    if (!faculties.includes(fields.facultyId) || !years.includes(fields.year)) {
      return respond(res, 400, {error: 'form'});
    }
    if (account) return respond(res, 409, {error: 'duplicate'});
    const code = newRecoveryCode();
    const hash = await passwordHash(password);
    const result = db.prepare(`
      INSERT INTO accounts (id,email,role,password_hash,recovery_hash,faculty_id,academic_year)
      VALUES (?,?,'student',?,?,?,?) ON CONFLICT(email) DO NOTHING
    `).run(id(), email, hash, recoveryDigest(code), fields.facultyId, fields.year);
    return result.changes ? respond(res, 201, {recoveryCode: code}) : respond(res, 409, {error: 'duplicate'});
  }

  if (typeof fields.recovery !== 'string' || fields.recovery.length > 64 || account?.role !== 'student' ||
      account.recovery_hash !== recoveryDigest(fields.recovery)) {
    return respond(res, 401, {error: 'recovery'});
  }
  const code = newRecoveryCode();
  const hash = await passwordHash(password);
  db.exec('BEGIN IMMEDIATE');
  try {
    const result = db.prepare('UPDATE accounts SET password_hash=?,recovery_hash=? WHERE id=? AND recovery_hash=?')
      .run(hash, recoveryDigest(code), account.id, account.recovery_hash);
    if (result.changes) db.prepare('DELETE FROM sessions WHERE account_id=?').run(account.id);
    db.exec('COMMIT');
    return result.changes ? respond(res, 200, {recoveryCode: code}) : respond(res, 401, {error: 'recovery'});
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

const server = createServer({requestTimeout: 20000, headersTimeout: 10000}, async (req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'same-origin');
  try {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname.startsWith('/api/')) return await api(req, res, url);
    if (!['GET', 'HEAD'].includes(req.method)) return respond(res, 405, {error: 'method'});
    if (url.pathname === '/' || url.pathname === '/index.html') {
      const session = JSON.stringify({account: publicAccount(accountFor(req))}).replace(/</g, '\\u003c');
      const html = index.replace(standaloneSession, () => standaloneSession.replace('null', session));
      res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'Vary': 'Cookie'});
      return res.end(req.method === 'HEAD' ? undefined : html);
    }
    const file = url.pathname.match(/^\/([a-z0-9-]+\.(js|css|png|webmanifest))$/);
    if (!file) return respond(res, 404, {error: 'missing'});
    const data = await readFile(new URL('../' + file[1], import.meta.url));
    res.writeHead(200, {'Content-Type': contentTypes[file[2]], 'Cache-Control': 'no-cache'});
    res.end(req.method === 'HEAD' ? undefined : data);
  } catch (error) {
    if (error.code === 'ENOENT') return respond(res, 404, {error: 'missing'});
    console.error('Request failed:', error.code || error.name);
    if (!res.headersSent) respond(res, 500, {error: 'server'});
    else res.end();
  }
});

server.listen(Number(process.env.PORT || 3000), process.env.HOST || '0.0.0.0', () => {
  console.log('Élan listening on port ' + server.address().port);
});
