// Pure functions: they return a NEW array and never modify the one they receive.
// A cart is an array of lines: [{ id: '4', qty: 2 }, ...]

export function addItem(items, id, maxQty) {
  const existing = items.find((item) => item.id === id);

  if (!existing) {
    return maxQty >= 1 ? [...items, { id, qty: 1 }] : items;
  }
  if (existing.qty >= maxQty) {
    return items;
  }
  return items.map((item) =>
    item.id === id ? { ...item, qty: item.qty + 1 } : item,
  );
}

export function decrementItem(items, id) {
  return items.map((item) =>
    item.id === id ? { ...item, qty: Math.max(1, item.qty - 1) } : item,
  );
}

export function removeItem(items, id) {
  return items.filter((item) => item.id !== id);
}

export function countItems(items) {
  return items.reduce((sum, item) => sum + item.qty, 0);
}

export function cartTotal(items, plants) {
  return items.reduce((sum, item) => {
    const plant = plants.find((p) => p.id === item.id);
    return plant ? sum + plant.price * item.qty : sum;
  }, 0);
}

// Joins the cart lines with the plant data: [{ plant, qty }, ...]
export function cartLines(items, plants) {
  return items.flatMap((item) => {
    const plant = plants.find((p) => p.id === item.id);
    return plant ? [{ plant, qty: item.qty }] : [];
  });
}
