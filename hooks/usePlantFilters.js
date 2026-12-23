import { useMemo, useState } from 'react';
import { filterPlants } from '../utils/plantFilters';

// Holds the filter state and returns the filtered list (derived, not stored).
export function usePlantFilters(plants, initialCategory = 'all') {
  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState('');
  const [sortByPrice, setSortByPrice] = useState(false);

  const visiblePlants = useMemo(
    () => filterPlants(plants, { category, query, sortByPrice }),
    [plants, category, query, sortByPrice],
  );

  const toggleSort = () => setSortByPrice((current) => !current);

  return {
    category,
    setCategory,
    query,
    setQuery,
    sortByPrice,
    toggleSort,
    visiblePlants,
  };
}
