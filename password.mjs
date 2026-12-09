import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const derive = promisify(scrypt);
const parameters = { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 };

export async function passwordHash(password) {
  const salt = randomBytes(16);
  const hash = await derive(password, salt, 32, parameters);
  return salt.toString('hex') + ':' + hash.toString('hex');
}

export async function passwordMatches(password, record) {
  const [salt, stored] = (record || '00000000000000000000000000000000:' + '0'.repeat(64)).split(':');
  const calculated = await derive(password, Buffer.from(salt, 'hex'), 32, parameters);
  return Boolean(record) && timingSafeEqual(Buffer.from(stored, 'hex'), calculated);
}
