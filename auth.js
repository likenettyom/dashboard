(() => {
  const accountsKey = 'elan-accounts-v1';
  const sessionKey = 'elan-session-v1';
  const views = {
    login: {title: 224, intro: 225},
    register: {title: 230, intro: 231},
    reset: {title: 235, intro: 236},
    recovery: {title: 243, intro: 246},
  };
  const authView = $('auth-view');
  const workspace = $('student-workspace');
  const passwordToggle = document.querySelector('[data-password-toggle]');
  let view = 'login';
  let error = 0;
  let status = 0;
  let busy = false;
  let passwordVisible = false;

  function readAccounts() {
    return JSON.parse(localStorage.getItem(accountsKey)) || {accounts: [], legacyOwner: ''};
  }

  function signedInAccount() {
    try {
      const session = JSON.parse(sessionStorage.getItem(sessionKey));
      if (!session) return null;
      const {accounts, legacyOwner} = readAccounts();
      const account = accounts.find(item => item.id === session.id && item.version === session.version);
      if (!account) return null;
      return {id: account.id, ownsLegacyGrades: account.id === legacyOwner, academicProfile: account.academicProfile};
    } catch {
      return null;
    }
  }

  const account = signedInAccount();
  globalThis.studentAcademicProfile = account?.academicProfile;
  studentStorageId = account ? (account.ownsLegacyGrades ? '' : account.id) : 'signed-out';
  document.body.dataset.authenticated = String(Boolean(account));
  authView.hidden = Boolean(account);
  workspace.hidden = !account;
  $('skip-link').href = account ? '#main-content' : '#auth-view';
  document.querySelectorAll('[data-workspace-control]').forEach(control => { control.hidden = !account; });

  $('sign-out').addEventListener('click', () => {
    sessionStorage.removeItem(sessionKey);
    if (location.hash) history.replaceState(null, '', location.href.split('#')[0]);
    location.reload();
  });

  window.addEventListener('storage', event => {
    if (account && (event.key === accountsKey || event.key === null) && !signedInAccount()) location.reload();
  });

  function updateFeedback() {
    for (const [id, code] of [['auth-error', error], ['auth-status', status]]) {
      const message = $(id);
      message.textContent = code ? t(code) : '';
      message.hidden = !code;
    }
  }

  function updatePasswordToggle() {
    $('login-password').type = passwordVisible ? 'text' : 'password';
    const label = t(passwordVisible ? 251 : 250);
    passwordToggle.setAttribute('aria-label', label);
    passwordToggle.title = label;
    passwordToggle.querySelector('.auth-eye-slash')?.toggleAttribute('hidden', !passwordVisible);
  }

  function renderRegisterSelect(select, prompt, options) {
    const value = select.value;
    select.replaceChildren(new Option(t(prompt), ''), ...options);
    select.value = value;
  }

  function renderAuth() {
    if (account) return;
    for (const name of Object.keys(views)) $('auth-' + name).hidden = name !== view;
    for (const [id, key] of [['auth-title', 'title'], ['auth-intro', 'intro']]) {
      const element = $(id);
      element.dataset.t = views[view][key];
      element.textContent = t(element.dataset.t);
    }
    document.title = t(views[view].title) + ' | Élan 20';
    if (view === 'register') {
      renderRegisterSelect($('register-faculty'), 262,
        gradebookFacultyCatalog.map(faculty => new Option(faculty.names[lang], faculty.id)));
      renderRegisterSelect($('register-year'), 263,
        gradebookAcademicYears.map(year => new Option(t(97 + year), String(year))));
    }
    updatePasswordToggle();
    updateFeedback();
  }

  function showView(next, {email, code = '', message = 0} = {}) {
    const previous = $('auth-' + view);
    const username = email ?? previous.elements?.namedItem('username')?.value ?? $('login-email').value;
    if (view === 'recovery') $('recovery-code').value = '';
    previous.reset?.();
    passwordVisible = false;
    view = next;
    error = 0;
    status = message;
    if (next === 'recovery') {
      $('recovery-code').value = code;
      $('login-email').value = username;
    } else {
      $(next + '-email').value = username;
    }
    renderAuth();
    $('auth-title').focus();
  }

  document.querySelectorAll('[data-auth-view]').forEach(button => {
    button.addEventListener('click', () => { if (!busy) showView(button.dataset.authView); });
  });

  $('brand-home').addEventListener('click', event => {
    if (account) return;
    event.preventDefault();
    if (!busy && view !== 'recovery' && view !== 'login') showView('login');
  });

  passwordToggle.addEventListener('click', () => {
    passwordVisible = !passwordVisible;
    updatePasswordToggle();
  });

  $('copy-recovery').addEventListener('click', async () => {
    const input = $('recovery-code');
    try {
      await navigator.clipboard.writeText(input.value);
      if (view !== 'recovery') return;
      status = 252;
    } catch {
      if (view !== 'recovery') return;
      input.focus();
      input.select();
      status = 253;
    }
    updateFeedback();
  });

  const hex = bytes => Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');

  const randomId = () => hex(crypto.getRandomValues(new Uint8Array(16)));

  async function hashSecret(secret, salt) {
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey('raw', encoder.encode(secret), 'PBKDF2', false, ['deriveBits']);
    const digest = await crypto.subtle.deriveBits({
      name: 'PBKDF2', hash: 'SHA-256', salt: encoder.encode(salt), iterations: 600000,
    }, key, 256);
    return hex(new Uint8Array(digest));
  }

  async function storeSecret(secret) {
    const salt = randomId();
    return {salt, digest: await hashSecret(secret, salt)};
  }

  async function makeCredentials(password) {
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const code = Array.from(crypto.getRandomValues(new Uint8Array(16)), byte => alphabet[byte & 31]).join('');
    const [passwordHash, recoveryHash] = await Promise.all([storeSecret(password), storeSecret(code)]);
    return {
      code: code.match(/.{4}/g).join('-'),
      credentials: {password: passwordHash, recovery: recoveryHash, version: randomId()},
    };
  }

  // Serialize account updates across tabs where Web Locks are available.
  function updateAccounts(action) {
    return navigator.locks ? navigator.locks.request(accountsKey, action) : action();
  }

  function saveAccounts(database) {
    localStorage.setItem(accountsKey, JSON.stringify(database));
  }

  function showError(code, field = $('auth-error')) {
    error = code;
    updateFeedback();
    field.focus();
  }

  function validateForm(form) {
    const invalid = form.querySelector('input:invalid, select:invalid');
    if (!invalid) return true;
    const validity = invalid.validity;
    const code = validity.valueMissing ? 256 : validity.typeMismatch ? 257 : 258;
    showError(code, invalid);
    return false;
  }

  async function authenticate(form) {
    const fields = new FormData(form);
    const email = fields.get('username').trim().toLowerCase();
    const password = fields.get('password');
    if (!globalThis.crypto?.subtle) return showError(259);
    if (view !== 'login' && password.length < 8) return showError(258, form.elements.namedItem('password'));
    if (view !== 'login' && fields.get('confirm') !== password) return showError(247);

    const stored = readAccounts().accounts.find(item => item.email === email);
    if (view === 'login') {
      if (!stored) return showError(260);
      if (await hashSecret(password, stored.password.salt) !== stored.password.digest) return showError(248);
      await updateAccounts(() => {
        if (!readAccounts().accounts.some(item => item.id === stored.id && item.version === stored.version)) {
          return showError(248);
        }
        sessionStorage.setItem(sessionKey, JSON.stringify({id: stored.id, version: stored.version}));
        location.reload();
      });
      return;
    }

    const registering = view === 'register';
    if (registering && stored) return showError(254);

    const facultyId = fields.get('faculty');
    const year = Number(fields.get('year'));
    if (registering) {
      if (!gradebookFacultyCatalog.some(faculty => faculty.id === facultyId)) return showError(256, $('register-faculty'));
      if (!gradebookAcademicYears.includes(year)) return showError(256, $('register-year'));
    } else {
      const code = fields.get('recovery').replace(/[\s-]/g, '').toUpperCase();
      if (!stored || await hashSecret(code, stored.recovery.salt) !== stored.recovery.digest) return showError(255);
    }
    const {code, credentials} = await makeCredentials(password);
    await updateAccounts(() => {
      const database = readAccounts();
      const matching = database.accounts.find(item => item.email === email);
      if (registering) {
        if (matching) return showError(254);
        const id = randomId();
        database.accounts.push({id, email, academicProfile: {facultyId, year}, ...credentials});
        if (!database.legacyOwner) database.legacyOwner = id;
      } else {
        if (!matching || matching.version !== stored.version) return showError(255);
        Object.assign(matching, credentials);
      }
      saveAccounts(database);
      showView('recovery', {email, code});
    });
  }

  for (const name of ['login', 'register', 'reset']) {
    const form = $('auth-' + name);
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (busy || !validateForm(form)) return;
      busy = true;
      const submit = form.querySelector('[type="submit"]');
      const label = submit.querySelector('[data-t]');
      const labelKey = label.dataset.t;
      submit.disabled = true;
      form.setAttribute('aria-busy', 'true');
      label.dataset.t = '261';
      label.textContent = t(261);
      error = 0;
      status = 0;
      updateFeedback();
      try {
        await authenticate(form);
      } catch {
        showError(249);
      } finally {
        label.dataset.t = labelKey;
        label.textContent = t(labelKey);
        form.removeAttribute('aria-busy');
        submit.disabled = false;
        busy = false;
      }
    });
  }

  $('auth-error').tabIndex = -1;

  document.addEventListener('elan:render', renderAuth);
})();
