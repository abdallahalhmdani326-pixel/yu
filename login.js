const form = document.querySelector('#loginForm');
const identityInput = document.querySelector('#identity');
const passwordInput = document.querySelector('#password');
const identityError = document.querySelector('#identityError');
const passwordError = document.querySelector('#passwordError');
const formMessage = document.querySelector('#formMessage');
const togglePassword = document.querySelector('#togglePassword');
const forgotLink = document.querySelector('#forgotLink');
const signupLink = document.querySelector('#signupLink');

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setError(input, errorElement, message) {
  const wrapper = input.closest('.input-wrap');
  wrapper.classList.toggle('has-error', Boolean(message));
  errorElement.textContent = message;
  input.setAttribute('aria-invalid', Boolean(message));
}

function validateIdentity() {
  const value = identityInput.value.trim();
  if (!value) {
    setError(identityInput, identityError, 'يرجى إدخال البريد الإلكتروني أو اسم المستخدم.');
    return false;
  }

  const looksLikeEmail = value.includes('@');
  if (looksLikeEmail && !emailPattern.test(value)) {
    setError(identityInput, identityError, 'يرجى كتابة بريد إلكتروني صحيح.');
    return false;
  }

  setError(identityInput, identityError, '');
  return true;
}

function validatePassword() {
  const value = passwordInput.value;
  if (!value) {
    setError(passwordInput, passwordError, 'يرجى إدخال كلمة المرور.');
    return false;
  }
  if (value.length < 6) {
    setError(passwordInput, passwordError, 'يجب أن تتكون كلمة المرور من 6 أحرف على الأقل.');
    return false;
  }

  setError(passwordInput, passwordError, '');
  return true;
}

identityInput.addEventListener('blur', validateIdentity);
passwordInput.addEventListener('blur', validatePassword);
identityInput.addEventListener('input', () => {
  if (identityInput.value) validateIdentity();
});
passwordInput.addEventListener('input', () => {
  if (passwordInput.value) validatePassword();
});

togglePassword.addEventListener('click', () => {
  const isHidden = passwordInput.type === 'password';
  passwordInput.type = isHidden ? 'text' : 'password';
  togglePassword.setAttribute('aria-pressed', String(isHidden));
  togglePassword.setAttribute('aria-label', isHidden ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور');
  togglePassword.querySelector('span').textContent = isHidden ? '◌' : '◉';
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  formMessage.className = 'form-message';
  formMessage.textContent = '';

  const identityIsValid = validateIdentity();
  const passwordIsValid = validatePassword();
  if (!identityIsValid || !passwordIsValid) {
    formMessage.classList.add('error');
    formMessage.textContent = 'تحقق من البيانات المدخلة ثم حاول مرة أخرى.';
    return;
  }

  const identity = identityInput.value.trim();
  const displayName = identity.includes('@') ? identity.split('@')[0] : identity;
  formMessage.textContent = `تم التحقق بنجاح، أهلًا ${displayName}!`;
});

function showDemoMessage(message) {
  formMessage.className = 'form-message';
  formMessage.textContent = message;
}

forgotLink.addEventListener('click', (event) => {
  event.preventDefault();
  showDemoMessage('ميزة استعادة كلمة المرور تجريبية وغير مربوطة حاليًا.');
});

signupLink.addEventListener('click', (event) => {
  event.preventDefault();
  showDemoMessage('صفحة إنشاء الحساب غير مضافة في هذه النسخة التجريبية.');
});
