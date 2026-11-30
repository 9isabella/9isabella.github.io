// Header shadow: blend into the page at the top, show shadow once scrolled
(function () {
  const header = document.querySelector('.site-header');
  if (!header) return;

  function update() {
    header.classList.toggle('is-scrolled', window.scrollY > 0);
  }

  window.addEventListener('scroll', update, { passive: true });
  update(); // handle reloads mid-page
})();

// Mobile menu toggle
(function () {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;

  function setOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', open);
  }

  toggle.addEventListener('click', function () {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  // Close after choosing a link, on Escape, or when resizing up to desktop
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });
  window.matchMedia('(min-width: 48rem)').addEventListener('change', function (mq) {
    if (mq.matches) setOpen(false);
  });
})();

// Password popup for case studies
// NOTE: this is a soft gate for a static site — it keeps casual visitors out
// but does not truly secure content. Only a SHA-256 hash of the password is
// stored here, never the password itself.
(function () {
  const PASSWORD_HASH = '638f83242fa1a7e17f27ead224091e89b42612d9f05fed697c3ed49875d29049';
  const STORAGE_KEY = 'caseStudiesUnlocked';

  const dialog = document.getElementById('password-dialog');
  if (!dialog || typeof dialog.showModal !== 'function' || !window.crypto || !crypto.subtle) return;

  const form = dialog.querySelector('form');
  const input = dialog.querySelector('#password-input');
  const error = dialog.querySelector('#password-error');
  let pendingHref = null;

  function isUnlocked() {
    try { return sessionStorage.getItem(STORAGE_KEY) === '1'; } catch (e) { return false; }
  }

  async function sha256(text) {
    const bytes = new TextEncoder().encode(text);
    const hash = await crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(hash), function (b) { return b.toString(16).padStart(2, '0'); }).join('');
  }

  function showError(message) {
    error.textContent = message;
    input.setAttribute('aria-invalid', 'true');
    form.classList.remove('is-shaking');
    void form.offsetWidth; // restart the animation
    form.classList.add('is-shaking');
    input.select();
  }

  document.addEventListener('click', function (e) {
    const link = e.target.closest('a[data-protected]');
    if (!link || isUnlocked()) return;
    e.preventDefault();
    pendingHref = link.href;
    dialog.showModal();
    input.focus();
  });

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    const value = input.value;
    if (!value) {
      showError('Please enter the password.');
      return;
    }
    if ((await sha256(value)) === PASSWORD_HASH) {
      try { sessionStorage.setItem(STORAGE_KEY, '1'); } catch (err) {}
      window.location.href = pendingHref;
    } else {
      showError('Incorrect password. Please try again.');
    }
  });

  input.addEventListener('input', function () {
    error.textContent = '';
    input.removeAttribute('aria-invalid');
  });

  dialog.querySelector('[data-close]').addEventListener('click', function () {
    dialog.close();
  });

  // Close when clicking the blurred backdrop
  dialog.addEventListener('click', function (e) {
    if (e.target === dialog) dialog.close();
  });

  dialog.addEventListener('close', function () {
    form.reset();
    error.textContent = '';
    input.removeAttribute('aria-invalid');
    form.classList.remove('is-shaking');
    pendingHref = null;
  });
})();
