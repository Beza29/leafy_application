const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateName(name) {
  if (name.trim().length < 2) return 'Please enter your name.';
  return '';
}

export function validateEmail(email) {
  if (!EMAIL_REGEX.test(email.trim())) return 'Enter a valid email address.';
  return '';
}

export function validatePassword(password) {
  if (password.length < 6) return 'Password must be at least 6 characters.';
  return '';
}

export function validateConfirm(password, confirm) {
  if (password !== confirm) return 'Passwords do not match.';
  return '';
}
