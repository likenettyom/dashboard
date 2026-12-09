(() => {
  const views = {
    login: {title: 224, intro: 225},
    register: {title: 230, intro: 231},
    reset: {title: 235, intro: 236},
    recovery: {title: 243, intro: 246},
  };
  const errors = {credentials: 248, form: 277, password: 258, duplicate: 275, recovery: 255, rate: 272};
  const account = JSON.parse($('elan-session').textContent)?.account || null;
  const isStudent = account?.role === 'student';
  const isAdmin = account?.role === 'admin';
  const passwordToggle = document.querySelector('[data-password-toggle]');
  const legacyLinksKey = 'elan-grade-links-v1';
  let view = 'login';
  let error = 0;
  let status = 0;
  let busy = false;
  let passwordVisible = false;
  let adminStudents = [];
  let adminOffset = 0;
  let adminHasMore = false;
  let adminLoading = true;
  let adminError = false;

  function legacyLinks() {
    try { return JSON.parse(localStorage.getItem(legacyLinksKey)) || {}; }
    catch { return {}; }
  }

  async function retainLegacyGrades(accountId, email, password) {
    try {
      const links = legacyLinks();
      if (Object.hasOwn(links, accountId)) return;
      const database = JSON.parse(localStorage.getItem('elan-accounts-v1'));
      const old = database?.accounts.find(item => item.email === email);
      if (!old) return;
      const encoder = new TextEncoder();
      const passwordKey = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']);
      const hash = await crypto.subtle.deriveBits({
        name: 'PBKDF2', hash: 'SHA-256', salt: encoder.encode(old.password.salt), iterations: 600000,
      }, passwordKey, 256);
      const hex = Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, '0')).join('');
      if (hex !== old.password.digest) return;
      links[accountId] = old.id === database.legacyOwner ? '' : old.id;
      localStorage.setItem(legacyLinksKey, JSON.stringify(links));
    } catch { /* Previous browser grades remain in their existing storage. */ }
  }

  globalThis.studentAcademicProfile = isStudent ? account.academicProfile : null;
  studentStorageId = isStudent ? (legacyLinks()[account.id] ?? account.id) : 'signed-out';
  document.body.dataset.authenticated = String(isStudent);
  $('auth-view').hidden = Boolean(account);
  $('student-workspace').hidden = !isStudent;
  $('admin-workspace').hidden = !isAdmin;
  $('skip-link').href = isStudent ? '#main-content' : isAdmin ? '#admin-workspace' : '#auth-view';
  document.querySelectorAll('[data-workspace-control]').forEach(control => { control.hidden = !isStudent; });
  $('sign-out').hidden = !account;

  async function request(path, data) {
    const options = {cache: 'no-store', credentials: 'same-origin'};
    if (data !== undefined) {
      options.method = 'POST';
      options.headers = {'Content-Type': 'application/json'};
      options.body = JSON.stringify(data);
    }
    const response = await fetch(new URL('api/' + path, document.baseURI), options);
    const result = await response.json();
    return {ok: response.ok, ...result};
  }

  $('sign-out').addEventListener('click', async () => {
    const button = $('sign-out');
    button.disabled = true;
    try {
      if (!(await request('logout', {})).ok) throw new Error();
      if (location.hash) history.replaceState(null, '', location.href.split('#')[0]);
      location.reload();
    } catch {
      button.disabled = false;
      window.alert(t(273));
    }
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

  function renderAdmin() {
    document.title = t(267) + ' | Élan 20';
    $('admin-status').textContent = adminLoading ? t(261) : adminError ? t(274) : adminStudents.length ? '' : t(268);
    $('admin-table').hidden = !adminStudents.length;
    $('admin-students').replaceChildren(...adminStudents.map(student => {
      const faculty = gradebookFacultyCatalog.find(item => item.id === student.facultyId);
      const row = document.createElement('tr');
      row.append(...[
        student.email,
        faculty?.names[lang] ?? student.facultyId,
        t(97 + student.year),
        new Date(student.createdAt).toLocaleDateString(locales[lang]),
      ].map(value => node('td', value)));
      return row;
    }));
    $('admin-actions').hidden = !adminHasMore && adminOffset === 0;
    $('admin-prev').disabled = adminLoading || adminOffset === 0;
    $('admin-next').disabled = adminLoading || !adminHasMore;
  }

  async function loadAdmin(offset) {
    adminLoading = true;
    adminError = false;
    renderAdmin();
    try {
      const result = await request('admin/students?offset=' + offset);
      if (result.error === 'credentials' || result.error === 'forbidden') return location.reload();
      if (!result.ok) throw new Error();
      adminStudents = result.students;
      adminHasMore = result.hasMore;
      adminOffset = offset;
    } catch {
      adminError = true;
    } finally {
      adminLoading = false;
      renderAdmin();
    }
  }

  function renderAuth() {
    if (isAdmin) return renderAdmin();
    if (account) return;
    for (const name of Object.keys(views)) $('auth-' + name).hidden = name !== view;
    $('auth-emblem').hidden = view === 'login';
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

  function showView(next, {email, code = ''} = {}) {
    const previous = $('auth-' + view);
    const username = email ?? previous.elements?.namedItem('username')?.value ?? $('login-email').value;
    if (view === 'recovery') $('recovery-code').value = '';
    previous.reset?.();
    passwordVisible = false;
    view = next;
    error = 0;
    status = 0;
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
    if (isStudent) return;
    event.preventDefault();
    if (!account && !busy && view !== 'recovery' && view !== 'login') showView('login');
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

  function showError(code, field = $('auth-error')) {
    error = code;
    updateFeedback();
    field.focus();
  }

  function validateForm(form) {
    const invalid = form.querySelector('input:invalid, select:invalid');
    if (!invalid) return true;
    const validity = invalid.validity;
    showError(validity.valueMissing ? 256 : validity.typeMismatch ? 257 : 258, invalid);
    return false;
  }

  async function authenticate(form) {
    const fields = new FormData(form);
    const email = fields.get('username').trim().toLowerCase();
    const password = fields.get('password');
    const updating = view === 'register' || view === 'reset';
    if (updating && password.length < 8) return showError(258, form.elements.namedItem('password'));
    if (updating && fields.get('confirm') !== password) return showError(247);

    const data = {email, password};
    if (view === 'register') {
      data.facultyId = fields.get('faculty');
      data.year = Number(fields.get('year'));
    }
    if (view === 'reset') data.recovery = fields.get('recovery');
    const result = await request(view, data);
    if (!result.ok) return showError(errors[result.error] || 274);
    if (updating) return showView('recovery', {email, code: result.recoveryCode});
    if (result.account.role === 'student') await retainLegacyGrades(result.account.id, email, password);
    location.reload();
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
        showError(273);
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
  if (isAdmin) {
    $('admin-prev').onclick = () => loadAdmin(Math.max(0, adminOffset - 50));
    $('admin-next').onclick = () => loadAdmin(adminOffset + 50);
    loadAdmin(0);
  }
})();
