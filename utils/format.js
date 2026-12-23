export const capitalize = (text) =>
  text ? text.charAt(0).toUpperCase() + text.slice(1) : '';

export const formatPrice = (value) => `\u20AC${value.toFixed(2)}`;
