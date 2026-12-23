// Pure functions for delivery addresses.
// An address: { id, label, fullName, phone, street, city, postalCode, isDefault }

export const LABELS = ['Home', 'Work', 'Other'];

export const EMPTY_ADDRESS = {
  label: 'Home',
  fullName: '',
  phone: '',
  street: '',
  city: '',
  postalCode: '',
};

const PHONE_REGEX = /^\+?[0-9 ]{8,15}$/;
const POSTAL_REGEX = /^[A-Za-z0-9 -]{3,10}$/;

// Returns one message per field ('' when the field is valid).
export function validateAddress(values) {
  return {
    fullName: values.fullName.trim() ? '' : 'Enter the full name.',
    phone: PHONE_REGEX.test(values.phone.trim())
      ? ''
      : 'Enter a valid phone number.',
    street: values.street.trim() ? '' : 'Enter the street and number.',
    city: values.city.trim() ? '' : 'Enter the city.',
    postalCode: POSTAL_REGEX.test(values.postalCode.trim())
      ? ''
      : 'Enter a valid postal code.',
  };
}

export const hasErrors = (errors) => Object.values(errors).some(Boolean);

// Removes the extra spaces around every text field.
export function cleanAddress(values) {
  return {
    ...values,
    fullName: values.fullName.trim(),
    phone: values.phone.trim(),
    street: values.street.trim(),
    city: values.city.trim(),
    postalCode: values.postalCode.trim(),
  };
}

export const newAddressId = () => String(Date.now());

// Adds a new address or replaces the one with the same id.
// Exactly one address is the default (the first one if none).
export function upsertAddress(list, address) {
  const exists = list.some((item) => item.id === address.id);
  let next = exists
    ? list.map((item) => (item.id === address.id ? address : item))
    : [...list, address];

  if (address.isDefault) {
    next = next.map((item) => ({ ...item, isDefault: item.id === address.id }));
  }
  if (!next.some((item) => item.isDefault)) {
    next = next.map((item, index) => ({ ...item, isDefault: index === 0 }));
  }
  return next;
}

export function withoutAddress(list, id) {
  const next = list.filter((item) => item.id !== id);
  if (next.length > 0 && !next.some((item) => item.isDefault)) {
    return next.map((item, index) => ({ ...item, isDefault: index === 0 }));
  }
  return next;
}

export function withDefaultAddress(list, id) {
  return list.map((item) => ({ ...item, isDefault: item.id === id }));
}
