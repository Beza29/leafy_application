// Pure functions for watering reminders (in-app only, no phone notification).
// A reminder: { id, plantId, plantName, everyDays, time: 'HH:MM', enabled }

export const FREQUENCIES = [
  { days: 1, label: 'Every day' },
  { days: 3, label: 'Every 3 days' },
  { days: 7, label: 'Weekly' },
];

export const TIMES = ['08:00', '12:00', '18:00'];

export const frequencyLabel = (days) => {
  const found = FREQUENCIES.find((f) => f.days === days);
  return found ? found.label : `Every ${days} days`;
};

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

const startOfDay = (date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

const withTime = (date, time) => {
  const [hours, minutes] = time.split(':').map(Number);
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
    hours,
    minutes,
  );
};

// The next moment the plant needs water: today at the chosen time if it is
// still ahead, otherwise one period later.
export function nextWatering(reminder, now = new Date()) {
  const today = withTime(now, reminder.time);
  if (today > now) return today;
  const next = new Date(today);
  next.setDate(next.getDate() + reminder.everyDays);
  return next;
}

// "Today, 18:00" / "Tomorrow, 08:00" / "25 Nov, 08:00"
export function describeNext(date, now = new Date()) {
  const dayDiff = Math.round(
    (startOfDay(date) - startOfDay(now)) / (24 * 60 * 60 * 1000),
  );
  const time = `${String(date.getHours()).padStart(2, '0')}:${String(
    date.getMinutes(),
  ).padStart(2, '0')}`;
  if (dayDiff === 0) return `Today, ${time}`;
  if (dayDiff === 1) return `Tomorrow, ${time}`;
  return `${date.getDate()} ${MONTHS[date.getMonth()]}, ${time}`;
}

export const newReminderId = () => String(Date.now());

export const addReminder = (list, reminder) => [...list, reminder];

export const removeReminder = (list, id) => list.filter((r) => r.id !== id);

export const toggleReminder = (list, id) =>
  list.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r));
