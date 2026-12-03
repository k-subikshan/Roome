(function () {
  const form = document.getElementById('registerForm');
  if (!form) return;

  const password = document.getElementById('password');
  const confirmPassword = document.getElementById('confirmPassword');
  const meter = document.getElementById('passwordMeter');
  const passwordHint = document.getElementById('passwordHint');
  const confirmHint = document.getElementById('confirmHint');

  document.querySelectorAll('[data-toggle-password]').forEach(button => {
    button.addEventListener('click', () => {
      const input = document.getElementById(button.dataset.togglePassword);
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      button.textContent = show ? 'Hide' : 'Show';
      button.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
    });
  });

  function updatePasswordStrength() {
    const value = password.value;
    let score = 0;
    if (value.length >= 8) score++;
    if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score++;
    if (/\d/.test(value)) score++;
    if (/[^A-Za-z0-9]/.test(value)) score++;
    meter.style.width = `${score * 25}%`;
    meter.dataset.strength = score <= 1 ? 'weak' : score <= 2 ? 'medium' : 'strong';
    passwordHint.textContent = !value ? 'Use at least 8 characters with a mix of letters and numbers.' : score <= 1 ? 'Try adding uppercase letters, numbers or symbols.' : score <= 2 ? 'Good start — add another character type to strengthen it.' : 'Strong password.';
    checkPasswordMatch();
  }

  function checkPasswordMatch() {
    if (!confirmPassword.value) {
      confirmHint.textContent = '';
      confirmHint.className = 'field-hint';
      return false;
    }
    const matches = password.value === confirmPassword.value;
    confirmHint.textContent = matches ? 'Passwords match.' : 'Passwords do not match.';
    confirmHint.className = `field-hint ${matches ? 'field-success' : 'field-error'}`;
    return matches;
  }

  password.addEventListener('input', updatePasswordStrength);
  confirmPassword.addEventListener('input', checkPasswordMatch);
  document.getElementById('googleRegister')?.addEventListener('click', () => {
    window.roomeToast?.('Google sign-up UI is ready for OAuth integration.');
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    if (password.value.length < 8) {
      password.setCustomValidity('Password must contain at least 8 characters.');
      password.reportValidity();
      password.setCustomValidity('');
      return;
    }
    if (!checkPasswordMatch()) {
      confirmPassword.focus();
      return;
    }
    if (!document.getElementById('terms').checked) return;
    window.roomeToast?.('Registration form looks good. Connect POST /api/auth/register to create accounts.');
  });
})();
