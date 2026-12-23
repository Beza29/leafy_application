import { useCallback, useEffect, useState } from 'react';
import { fetchPlants } from '../services/plantService';

// The three states of a request: loading, error, data.
export function usePlants() {
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setPlants(await fetchPlants());
    } catch {
      setError('Could not load the plants.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { plants, loading, error, reload: load };
}
