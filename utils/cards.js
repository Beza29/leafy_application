// Pure functions for the payment cards (DEMO: nothing real is processed).
// A stored card keeps ONLY: { id, brand, last4, holder, expiry, isDefault }.
// The full number and the security code are never saved.

export const onlyDigits = (text) => text.replace(/\D/g, '');

export function detectBrand(number) {
  const digits = onlyDigits(number);
  if (digits.startsWith('4')) return 'Visa';
  if (/^(5[1-5]|2[2-7])/.test(digits)) return 'Mastercard';
  if (/^3[47]/.test(digits)) return 'Amex';
  return 'Card';
}

// "4242424242424242" -> "4242 4242 4242 4242"
export function formatCardNumber(text) {
  return onlyDigits(text)
    .slice(0, 16)
    .replace(/(.{4})/g, '$1 ')
    .trim();
}

// "1228" -> "12/28"
export function formatExpiry(text) {
  const digits = onlyDigits(text).slice(0, 6);
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
}

// Luhn algorithm: the check every real card number passes.
export function passesLuhn(number) {
  const digits = onlyDigits(number).split('').reverse().map(Number);
  const sum = digits.reduce((total, digit, index) => {
    if (index % 2 === 1) {
      const doubled = digit * 2;
      return total + (doubled > 9 ? doubled - 9 : doubled);
    }
    return total + digit;
  }, 0);
  return digits.length > 0 && sum % 10 === 0;
}

export function isExpiryValid(expiry, now = new Date()) {
  const match = /^(\d{2})\/(\d{2}|\d{4})$/.exec(expiry);
  if (!match) return false;
  const month = Number(match[1]);
  const year = match[2].length === 2 ? 2000 + Number(match[2]) : Number(match[2]);
  if (month < 1 || month > 12) return false;
  // A card is valid until the end of its expiry month.
  return new Date(year, month, 1) > now;
}

// One message per field ('' when valid).
export function validateCard(values, now = new Date()) {
  const digits = onlyDigits(values.number);
  const cvvLength = detectBrand(values.number) === 'Amex' ? 4 : 3;
  return {
    number:
      digits.length >= 13 && digits.length <= 16 && passesLuhn(digits)
        ? ''
        : 'Enter a valid card number.',
    holder: values.holder.trim() ? '' : 'Enter the name on the card.',
    expiry: isExpiryValid(values.expiry, now)
      ? ''
      : 'Enter a valid expiry date (MM/YY).',
    cvv:
      onlyDigits(values.cvv).length === cvvLength
        ? ''
        : `Enter the ${cvvLength}-digit security code.`,
  };
}

export const hasErrors = (errors) => Object.values(errors).some(Boolean);

// Keeps only what is allowed to be stored.
export function buildCard(values, id) {
  return {
    id,
    brand: detectBrand(values.number),
    last4: onlyDigits(values.number).slice(-4),
    holder: values.holder.trim(),
    expiry: values.expiry.replace(/\/\d{2}(\d{2})$/, '/$1'),
    isDefault: false,
  };
}

export const newCardId = () => String(Date.now());

// The first card is the default; a new default replaces the old one.
export function addCard(list, card) {
  const next = [...list, card];
  if (card.isDefault || !next.some((c) => c.isDefault)) {
    return next.map((c) => ({
      ...c,
      isDefault: card.isDefault ? c.id === card.id : c === next[0],
    }));
  }
  return next;
}

export function removeCard(list, id) {
  const next = list.filter((c) => c.id !== id);
  if (next.length > 0 && !next.some((c) => c.isDefault)) {
    return next.map((c, index) => ({ ...c, isDefault: index === 0 }));
  }
  return next;
}

export const withDefaultCard = (list, id) =>
  list.map((c) => ({ ...c, isDefault: c.id === id }));
