const currentDate = new Date();

export const today = {
  day: currentDate.getDate(),
  month: currentDate.getMonth(),
  year: currentDate.getFullYear()
};

const TODAY_SLOTS = [
  { time: '09:00', available: true },
  { time: '10:00', available: false },
  { time: '11:00', available: true },
  { time: '12:00', available: true },
  { time: '13:00', available: false },
  { time: '14:00', available: true },
  { time: '15:00', available: true },
  { time: '16:00', available: false },
  { time: '17:00', available: true },
  { time: '18:00', available: true },
  { time: '19:00', available: false }
];

const OTHER_DAYS_SLOTS = [
  { time: '09:00', available: false },
  { time: '10:00', available: true },
  { time: '11:00', available: true },
  { time: '12:00', available: false },
  { time: '13:00', available: true },
  { time: '14:00', available: true },
  { time: '15:00', available: false },
  { time: '16:00', available: true },
  { time: '17:00', available: false },
  { time: '18:00', available: true },
  { time: '19:00', available: true }
];

export function getSlotsForDate(date) {
  const isToday =
    date.day === today.day &&
    date.month === today.month &&
    date.year === today.year;

  const source = isToday ? TODAY_SLOTS : OTHER_DAYS_SLOTS;

  return source.map((slot) => ({ ...slot }));
}