import { useMemo } from 'react';
import { useShop } from '../context/ShopContext';
import { describeNext, nextWatering } from '../utils/reminders';

// Reminders from the shop context + the computed "next watering" text.
export function useReminders() {
  const { reminders, saveReminder, deleteReminder, switchReminder } = useShop();

  const items = useMemo(() => {
    const now = new Date();
    return reminders.map((reminder) => ({
      ...reminder,
      nextText: reminder.enabled
        ? describeNext(nextWatering(reminder, now), now)
        : 'Paused',
    }));
  }, [reminders]);

  return { items, saveReminder, deleteReminder, switchReminder };
}
