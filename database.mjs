import { DatabaseSync } from 'node:sqlite';
import { readFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomBytes, createHash } from 'node:crypto';
import { runInNewContext } from 'node:vm';

const catalog = new URL('../curriculum.js', import.meta.url);
export const { faculties, years } = runInNewContext(
  readFileSync(catalog, 'utf8') +
  '\n;({ faculties: gradebookFacultyCatalog.map(({id}) => id), years: gradebookAcademicYears });',
  {},
);
export const id = () => randomBytes(16).toString('hex');
export const token = () => randomBytes(32).toString('base64url');
export const digest = value => createHash('sha256').update(value).digest('hex');
export const emailFrom = value => typeof value === 'string' && value.length <= 254
  ? value.trim().toLowerCase() : '';
export const validEmail = email => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
export const validPassword = password => typeof password === 'string' && password.length >= 8 && password.length <= 128;

export function openDatabase(filename = process.env.ELAN_DB || fileURLToPath(new URL('./data/elan.sqlite', import.meta.url))) {
  if (filename !== ':memory:') mkdirSync(dirname(filename), {recursive: true, mode: 0o700});
  const db = new DatabaseSync(filename);
  db.exec(`
    PRAGMA foreign_keys = ON;
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS accounts (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL UNIQUE,
      role TEXT NOT NULL CHECK (role IN ('student','admin')),
      password_hash TEXT NOT NULL,
      recovery_hash TEXT,
      faculty_id TEXT,
      academic_year INTEGER,
      created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
      CHECK ((role = 'student') = (faculty_id IS NOT NULL AND academic_year IS NOT NULL AND recovery_hash IS NOT NULL))
    );
    CREATE TABLE IF NOT EXISTS sessions (
      token_hash TEXT PRIMARY KEY,
      account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
      expires_at INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS sessions_account ON sessions(account_id);
    CREATE INDEX IF NOT EXISTS sessions_expiry ON sessions(expires_at);
  `);
  return db;
}

export function publicAccount(account) {
  return account ? {
    id: account.id,
    email: account.email,
    role: account.role,
    academicProfile: account.role === 'student' ? {
      facultyId: account.faculty_id,
      year: account.academic_year,
    } : null,
  } : null;
}
