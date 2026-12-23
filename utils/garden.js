// Pure functions for "My garden".
// The garden is built from the plants found in the user's orders.
// lastMap: { [plantId]: ISO date of the last watering }

export const DEFAULT_EVERY_DAYS = 3;

const DAY_MS = 24 * 60 * 60 * 1000;
const startOfDay = (date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

// [{ plantId, name, image, qty }] summed over all the orders.
export function ownedPlants(orders) {
  const byId = new Map();
  orders.forEach((order) => {
    order.items.forEach((item) => {
      const current = byId.get(item.plantId);
      byId.set(item.plantId, {
        plantId: item.plantId,
        name: item.name,
        image: item.image,
        qty: (current ? current.qty : 0) + item.qty,
      });
    });
  });
  return [...byId.values()];
}

// "Never watered yet" / "Watered today" / "Watered yesterday" / "Watered 4 days ago"
export function describeLastWatered(iso, now = new Date()) {
  if (!iso) return 'Never watered yet';
  const days = Math.round(
    (startOfDay(now) - startOfDay(new Date(iso))) / DAY_MS,
  );
  if (days <= 0) return 'Watered today';
  if (days === 1) return 'Watered yesterday';
  return `Watered ${days} days ago`;
}

// true when never watered, or when the period has passed.
export function needsWater(iso, everyDays = DEFAULT_EVERY_DAYS, now = new Date()) {
  if (!iso) return true;
  const days = Math.round(
    (startOfDay(now) - startOfDay(new Date(iso))) / DAY_MS,
  );
  return days >= everyDays;
}

export const markWatered = (lastMap, plantId, now = new Date()) => ({
  ...lastMap,
  [plantId]: now.toISOString(),
});

export const markManyWatered = (lastMap, plantIds, now = new Date()) =>
  plantIds.reduce((map, id) => markWatered(map, id, now), lastMap);

// { done, total } = plants that do NOT need water now / all plants.
export function careProgress(items, lastMap, now = new Date()) {
  const total = items.length;
  const done = items.filter(
    (item) => !needsWater(lastMap[item.plantId], DEFAULT_EVERY_DAYS, now),
  ).length;
  return { done, total, ratio: total === 0 ? 0 : done / total };
}

// Items enriched with the watering state, the thirsty ones first.
export function gardenItems(orders, lastMap, now = new Date()) {
  return ownedPlants(orders)
    .map((item) => ({
      ...item,
      lastWatered: lastMap[item.plantId] || null,
      status: describeLastWatered(lastMap[item.plantId], now),
      thirsty: needsWater(lastMap[item.plantId], DEFAULT_EVERY_DAYS, now),
    }))
    .sort((a, b) => Number(b.thirsty) - Number(a.thirsty));
}
