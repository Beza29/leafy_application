// Pure functions: they receive values and return a NEW array.
// They never modify the array they receive.

export function matchesCategory(plant, category) {
  return category === 'all' || plant.type === category;
}

export function matchesQuery(plant, query) {
  const text = query.trim().toLowerCase();
  if (text === '') return true;
  return (
    plant.name.toLowerCase().includes(text) ||
    (plant.description || '').toLowerCase().includes(text)
  );
}

export function filterPlants(plants, { category, query, sortByPrice }) {
  const result = plants.filter(
    (plant) => matchesCategory(plant, category) && matchesQuery(plant, query),
  );

  // .filter() already returned a copy, so sorting it is safe.
  if (sortByPrice) {
    return result.sort((a, b) => a.price - b.price);
  }
  return result.sort((a, b) => b.rating - a.rating);
}
