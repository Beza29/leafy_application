import { PROMO_CODES } from '../data/promoCodes';

// Returns { code, percent } for a valid code, or null.
export function findPromo(input) {
  const code = input.trim().toUpperCase();
  if (!Object.prototype.hasOwnProperty.call(PROMO_CODES, code)) {
    return null;
  }
  return { code, percent: PROMO_CODES[code] };
}

// Amount taken off the subtotal, rounded to the cent.
export function discountAmount(subtotal, promo) {
  return promo ? Math.round(subtotal * promo.percent) / 100 : 0;
}
