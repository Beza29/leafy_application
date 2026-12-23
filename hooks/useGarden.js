import { useMemo } from 'react';
import { useShop } from '../context/ShopContext';
import {
  gardenItems,
  careProgress,
  markWatered,
  markManyWatered,
} from '../utils/garden';

export function useGarden() {
  const { orders, garden, setGarden } = useShop();

  const items = useMemo(() => gardenItems(orders, garden), [orders, garden]);
  const progress = useMemo(() => careProgress(items, garden), [items, garden]);

  const water = (plantId) => setGarden((prev) => markWatered(prev, plantId));
  const waterMany = (plantIds) =>
    setGarden((prev) => markManyWatered(prev, plantIds));

  return { items, progress, water, waterMany };
}
