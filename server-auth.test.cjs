const assert = require('node:assert/strict');
const { spawn, spawnSync } = require('node:child_process');
const { once } = require('node:events');
const { randomBytes } = require('node:crypto');
const { mkdtempSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { DatabaseSync } = require('node:sqlite');
const { test } = require('node:test');

async function startServer(database) {
  const child = spawn(process.execPath, ['server/main.mjs'], {
    cwd: join(__dirname, '..'),
    env: {...process.env, ELAN_DB: database, ELAN_PUBLIC_ORIGIN: '', NODE_ENV: 'test', PORT: '0', HOST: '127.0.0.1'},
  });
  try {
    const port = await new Promise((resolve, reject) => {
      child.once('error', reject);
      child.once('exit', code => reject(new Error('Server exited with code ' + code)));
      child.stderr.on('data', chunk => { if (!chunk.toString().includes('ExperimentalWarning')) process.stderr.write(chunk); });
      child.stdout.on('data', chunk => {
        const match = chunk.toString().match(/listening on port (\d+)/);
        if (match) resolve(match[1]);
      });
    });
    return {child, origin: 'http://127.0.0.1:' + port};
  } catch (error) {
    child.kill();
    throw error;
  }
}

async function stopServer(server) {
  if (!server || server.child.exitCode !== null || server.child.signalCode !== null) return;
  const exited = once(server.child, 'exit');
  server.child.kill();
  await exited;
}

test('central accounts persist, recovery revokes sessions and admin data requires the server-verified role', {timeout: 20000}, async () => {
  const temp = mkdtempSync(join(tmpdir(), 'elan-auth-'));
  const database = join(temp, 'elan.sqlite');
  const adminEmail = 'admin@example.com';
  const studentEmail = 'student@example.com';
  const adminPassword = randomBytes(18).toString('base64url');
  const studentPassword = randomBytes(18).toString('base64url');
  const newPassword = randomBytes(18).toString('base64url');
  const created = spawnSync(process.execPath, ['server/create-admin.mjs', adminEmail], {
    cwd: join(__dirname, '..'),
    env: {...process.env, ELAN_DB: database, ELAN_ADMIN_PASSWORD: adminPassword},
    encoding: 'utf8',
  });
  assert.equal(created.status, 0, created.stderr);
  let server;
  try {
    server = await startServer(database);
    const post = (path, data, cookie, origin = server.origin) => fetch(server.origin + '/api/' + path, {
      method: 'POST',
      headers: {'Content-Type': 'application/json', Origin: origin, ...(cookie ? {Cookie: cookie} : {})},
      body: JSON.stringify(data),
    });
    const students = cookie => fetch(server.origin + '/api/admin/students', {headers: cookie ? {Cookie: cookie} : {}});
    const registration = {email: studentEmail, password: studentPassword, facultyId: 'law', year: 3, role: 'admin'};
    assert.equal((await post('register', registration, null, 'https://other.example')).status, 403);
    const response = await post('register', registration);
    assert.equal(response.status, 201);
    const {recoveryCode} = await response.json();
    assert.match(recoveryCode, /^(?:[A-Z2-9]{4}-){3}[A-Z2-9]{4}$/);
    assert.equal((await post('register', registration)).status, 409);
    assert.equal((await students()).status, 401);
    assert.equal((await post('admin/login', registration)).status, 404);

    const signIn = await post('login', registration);
    assert.equal(signIn.status, 200);
    const student = (await signIn.json()).account;
    assert.equal(student.role, 'student');
    assert.deepEqual(student.academicProfile, {facultyId: 'law', year: 3});
    const cookie = signIn.headers.get('set-cookie');
    assert.match(cookie, /HttpOnly; SameSite=Lax/);
    const studentCookie = cookie.split(';')[0];
    assert.equal((await students(studentCookie)).status, 403);
    const html = await fetch(server.origin + '/', {headers: {Cookie: studentCookie}});
    assert.equal(html.headers.get('cache-control'), 'no-store');
    assert.match(await html.text(), /student@example\.com/);
    assert.doesNotMatch(await (await fetch(server.origin + '/')).text(), /student@example\.com/);
    assert.equal((await fetch(server.origin + '/server/data/elan.sqlite')).status, 404);

    const administrator = await post('login', {email: adminEmail, password: adminPassword});
    assert.equal(administrator.status, 200);
    assert.equal((await administrator.json()).account.role, 'admin');
    const adminCookie = administrator.headers.get('set-cookie').split(';')[0];
    const accounts = await students(adminCookie);
    assert.equal(accounts.status, 200);
    const list = await accounts.json();
    assert.equal(list.students.length, 1);
    assert.deepEqual(Object.keys(list.students[0]), ['email','facultyId','year','createdAt']);
    assert.equal(list.students[0].email, studentEmail);
    const stored = new DatabaseSync(database);
    const row = stored.prepare('SELECT password_hash, recovery_hash FROM accounts WHERE email=?').get(studentEmail);
    assert.match(row.password_hash, /^[a-f0-9]{32}:[a-f0-9]{64}$/);
    assert.match(row.recovery_hash, /^[a-f0-9]{64}$/);
    assert.equal(stored.prepare('SELECT token_hash FROM sessions WHERE account_id=?').get(student.id).token_hash
      .includes(studentCookie.split('=')[1]), false);
    stored.close();

    const reset = await post('reset', {email: studentEmail, password: newPassword, recovery: recoveryCode});
    assert.equal(reset.status, 200);
    assert.notEqual((await reset.json()).recoveryCode, recoveryCode);
    assert.equal((await post('reset', {email: studentEmail, password: newPassword, recovery: recoveryCode})).status, 401);
    assert.doesNotMatch(await (await fetch(server.origin + '/', {headers: {Cookie: studentCookie}})).text(), /student@example\.com/);
    assert.equal((await post('login', registration)).status, 401);

    await stopServer(server);
    server = await startServer(database);
    assert.equal((await post('login', {email: studentEmail, password: newPassword})).status, 200);
    assert.equal((await students(adminCookie)).status, 200);
    assert.equal((await post('logout', {}, adminCookie)).status, 200);
    assert.equal((await students(adminCookie)).status, 401);
  } finally {
    await stopServer(server);
    rmSync(temp, {recursive: true, force: true});
  }
});
