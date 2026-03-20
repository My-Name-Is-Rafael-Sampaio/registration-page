/* ── Helpers ──────────────────────────────────────────── */
const $ = id => document.getElementById(id);

function showError(fieldId, errorId, show) {
  const field = $(fieldId);
  const err   = $(errorId);
  if (!field || !err) return;

  if (show) {
    field.classList.add('error');
    err.classList.add('visible');
  } else {
    field.classList.remove('error');
    err.classList.remove('visible');
  }
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

/* ── Toggle password visibility ───────────────────────── */
function togglePassword(inputId, btn) {
  const input  = $(inputId);
  const isPass = input.type === 'password';
  input.type   = isPass ? 'text' : 'password';

  const svgEye    = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>';
  const svgEyeOff = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>';

  btn.querySelector('svg').innerHTML = isPass ? svgEyeOff : svgEye;
  btn.setAttribute('aria-label', isPass ? 'Ocultar senha' : 'Mostrar senha');
}

/* ── Real-time (blur/input) validation ────────────────── */
function attachLiveValidation() {
  $('name').addEventListener('blur', () => {
    showError('field-name', 'err-name', $('name').value.trim().length < 3);
  });

  $('email').addEventListener('blur', () => {
    const v = $('email').value.trim();
    showError('field-email', 'err-email', v && !validateEmail(v));
  });

  $('age').addEventListener('blur', () => {
    const v = parseInt($('age').value, 10);
    showError('field-age', 'err-age', $('age').value && (isNaN(v) || v < 1 || v > 120));
  });

  $('password').addEventListener('input', () => {
    if ($('password').value.length > 0)
      showError('field-password', 'err-password', $('password').value.length < 8);
  });

  $('confirm').addEventListener('blur', () => {
    if ($('confirm').value.length > 0)
      showError('field-confirm', 'err-confirm', $('confirm').value !== $('password').value);
  });
}

/* ── Full submit validation ───────────────────────────── */
function validateForm() {
  let valid = true;

  const name = $('name').value.trim();
  showError('field-name', 'err-name', name.length < 3);
  if (name.length < 3) valid = false;

  const email = $('email').value.trim();
  showError('field-email', 'err-email', !email || !validateEmail(email));
  if (!email || !validateEmail(email)) valid = false;

  const pwd = $('password').value;
  showError('field-password', 'err-password', pwd.length < 8);
  if (pwd.length < 8) valid = false;

  const conf = $('confirm').value;
  showError('field-confirm', 'err-confirm', conf !== pwd);
  if (conf !== pwd) valid = false;

  const age = parseInt($('age').value, 10);
  const ageInvalid = !$('age').value || isNaN(age) || age < 1 || age > 120;
  showError('field-age', 'err-age', ageInvalid);
  if (ageInvalid) valid = false;

  showError('field-birthdate', 'err-birthdate', !$('birthdate').value);
  if (!$('birthdate').value) valid = false;

  showError('field-country', 'err-country', !$('country').value);
  if (!$('country').value) valid = false;

  const genderChecked = document.querySelector('input[name="gender"]:checked');
  showError('field-gender', 'err-gender', !genderChecked);
  if (!genderChecked) valid = false;

  showError('field-terms', 'err-terms', !$('terms').checked);
  if (!$('terms').checked) valid = false;

  return valid;
}

/* ── Toast ────────────────────────────────────────────── */
function showToast() {
  const toast = $('toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3200);
}

/* ── Init ─────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  attachLiveValidation();

  // Impede datas de nascimento futuras
  const today = new Date().toISOString().split('T')[0];
  $('birthdate').setAttribute('max', today);

  $('registerForm').addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validateForm()) {
      const firstErr = document.querySelector('.field.error');
      if (firstErr) firstErr.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    showToast();
    this.reset();
  });
});
