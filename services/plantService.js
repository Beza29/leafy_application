import plants from '../data/plants.json';

const FAKE_LATENCY_MS = 800;

// Simulates a network request. In a real app this would be fetch(url).
export function fetchPlants() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(plants), FAKE_LATENCY_MS);
  });
}

// Synchronous lookup used by the details screen (the data is local).
export function getPlantById(id) {
  return plants.find((plant) => plant.id === String(id)) ?? null;
}
