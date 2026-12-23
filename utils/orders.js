// Pure functions for orders.
// An order: { id, createdAt, items, subtotal, discount, promoCode, total, status }

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

// Builds an order from the cart lines. It keeps a snapshot of the prices.
export function buildOrder({ lines, subtotal, discount, promoCode, now }) {
  return {
    id: String(now.getTime()),
    createdAt: now.toISOString(),
    items: lines.map(({ plant, qty }) => ({
      plantId: plant.id,
      name: plant.name,
      price: plant.price,
      image: plant.image,
      qty,
    })),
    subtotal,
    discount,
    promoCode,
    total: Math.round((subtotal - discount) * 100) / 100,
    status: 'Processing',
  };
}

// "#LF-" + the last 6 digits of the id
export const orderNumber = (order) => `#LF-${order.id.slice(-6)}`;

// "23 Nov 2026"
export function formatOrderDate(iso) {
  const date = new Date(iso);
  return `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

// The steps of an order, in order.
export const STATUSES = ['Processing', 'Shipped', 'Delivered'];

export const statusIndex = (status) => {
  const index = STATUSES.indexOf(status);
  return index === -1 ? 0 : index;
};

// Processing -> Shipped -> Delivered (and it stops at Delivered).
export const nextStatus = (status) =>
  STATUSES[Math.min(statusIndex(status) + 1, STATUSES.length - 1)];

// Returns a NEW list where only that order moved to its next status.
export const withNextStatus = (orders, id) =>
  orders.map((order) =>
    order.id === id ? { ...order, status: nextStatus(order.status) } : order,
  );
