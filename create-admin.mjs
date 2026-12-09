import { openDatabase, id, emailFrom, validEmail, validPassword } from './database.mjs';
import { passwordHash } from './password.mjs';

const email = emailFrom(process.argv[2]);
let password = process.env.ELAN_ADMIN_PASSWORD;
if (!validEmail(email)) {
  console.error('Usage: npm run create-admin -- admin@example.com');
  process.exit(1);
}

if (password === undefined && process.stdin.isTTY) {
  process.stdout.write('Admin password (at least 12 characters): ');
  process.stdin.setRawMode(true);
  process.stdin.setEncoding('utf8');
  password = '';
  await new Promise(resolve => {
    process.stdin.on('data', function read(chunk) {
      for (const char of chunk) {
        if (char === '\u0003') process.exit(130);
        if (char === '\r' || char === '\n') {
          process.stdin.off('data', read);
          process.stdin.setRawMode(false);
          process.stdin.pause();
          process.stdout.write('\n');
          resolve();
          return;
        }
        if (char === '\u007f' || char === '\b') password = password.slice(0, -1);
        else if (char >= ' ' && password.length < 128) password += char;
      }
    });
  });
}

if (!validPassword(password) || password.length < 12) {
  console.error('Use a password of 12 to 128 characters. For non-interactive setup, supply ELAN_ADMIN_PASSWORD through your secret manager.');
  process.exit(1);
}

process.umask(0o077);
const db = openDatabase();
const hash = await passwordHash(password);
const result = db.prepare("INSERT INTO accounts (id,email,role,password_hash) VALUES (?,?,'admin',?) ON CONFLICT(email) DO NOTHING")
  .run(id(), email, hash);
if (!result.changes) {
  console.error('This email already belongs to an account. Choose a separate administrator email.');
  process.exitCode = 1;
} else {
  console.log('Administrator account created.');
}
db.close();
