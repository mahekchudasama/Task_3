// Password toggle
const togglePw = document.getElementById('togglePw');
const pwInput = document.getElementById('password');
togglePw.addEventListener('click', () => {
  const isText = pwInput.type === 'text';
  pwInput.type = isText ? 'password' : 'text';
  togglePw.setAttribute('aria-label', isText ? 'Show password' : 'Hide password');
  togglePw.querySelector('svg').style.opacity = isText ? '1' : '0.5';
});

// Form validation
const form = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const submitBtn = document.getElementById('submitBtn');

function validateEmail(val) {
  if (!val) return 'Email is required.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return 'Enter a valid email address.';
  return '';
}

function validatePassword(val) {
  if (!val) return 'Password is required.';
  if (val.length < 6) return 'Password must be at least 6 characters.';
  return '';
}

function setError(input, errorEl, message) {
  errorEl.textContent = message;
  if (message) input.classList.add('error');
  else input.classList.remove('error');
}

// Live validation
emailInput.addEventListener('blur', () => {
  setError(emailInput, emailError, validateEmail(emailInput.value.trim()));
});
pwInput.addEventListener('blur', () => {
  setError(pwInput, passwordError, validatePassword(pwInput.value));
});
emailInput.addEventListener('input', () => { if (emailError.textContent) setError(emailInput, emailError, validateEmail(emailInput.value.trim())); });
pwInput.addEventListener('input', () => { if (passwordError.textContent) setError(pwInput, passwordError, validatePassword(pwInput.value)); });

// Submit
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const eErr = validateEmail(emailInput.value.trim());
  const pErr = validatePassword(pwInput.value);
  setError(emailInput, emailError, eErr);
  setError(pwInput, passwordError, pErr);
  if (eErr || pErr) return;

  submitBtn.classList.add('loading');
  submitBtn.disabled = true;

  // Simulate API call
  setTimeout(() => {
    submitBtn.classList.remove('loading');
    submitBtn.querySelector('.btn-text').textContent = '✓ Signed in!';
    submitBtn.style.background = '#16A34A';
    setTimeout(() => {
      submitBtn.querySelector('.btn-text').textContent = 'Sign in';
      submitBtn.style.background = '';
      submitBtn.disabled = false;
    }, 2500);
  }, 1800);
});

// Forgot Password Modal
const forgotLink = document.getElementById('forgotLink');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const sendResetBtn = document.getElementById('sendResetBtn');

forgotLink.addEventListener('click', (e) => { e.preventDefault(); modalOverlay.classList.add('active'); });
modalClose.addEventListener('click', () => modalOverlay.classList.remove('active'));
modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) modalOverlay.classList.remove('active'); });

sendResetBtn.addEventListener('click', () => {
  const val = document.getElementById('resetEmail').value.trim();
  if (!val) { alert('Please enter your email.'); return; }
  sendResetBtn.textContent = '✓ Link sent!';
  sendResetBtn.style.background = '#16A34A';
  setTimeout(() => {
    sendResetBtn.textContent = 'Send reset link';
    sendResetBtn.style.background = '';
    modalOverlay.classList.remove('active');
  }, 2000);
});

// Close modal on Escape
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') modalOverlay.classList.remove('active'); });
