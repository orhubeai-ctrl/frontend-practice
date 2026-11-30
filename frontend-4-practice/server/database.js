const now = new Date();

export const today = {
  day: now.getDate(),
  month: now.getMonth(),
  year: now.getFullYear()
};

const TODAY_SLOTS = [
  { time: '09:00', available: true },
  { time: '10:30', available: false },
  { time: '12:00', available: true },
  { time: '13:30', available: true },
  { time: '15:00', available: false },
  { time: '16:30', available: true },
  { time: '18:00', available: true },
  { time: '19:30', available: false }
];

const ALTERNATE_SLOTS = [
  { time: '09:00', available: false },
  { time: '10:30', available: true },
  { time: '12:00', available: true },
  { time: '13:30', available: false },
  { time: '15:00', available: true },
  { time: '16:30', available: false },
  { time: '18:00', available: true },
  { time: '19:30', available: true }
];

export function getSlotsForDate(date) {
  const isToday =
    date.day === today.day &&
    date.month === today.month &&
    date.year === today.year;

  const source = isToday ? TODAY_SLOTS : ALTERNATE_SLOTS;

  return source.map((slot) => ({ ...slot }));
}