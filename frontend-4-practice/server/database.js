const currentDate = new Date();

export const today = {
  day: currentDate.getDate(),
  month: currentDate.getMonth(),
  year: currentDate.getFullYear()
};

const DEMO_SLOTS = [
  { time: '10:00', available: true },
  { time: '11:00', available: true },
  { time: '12:00', available: true },
  { time: '13:00', available: false },
  { time: '14:00', available: true },
  { time: '15:30', available: true },
  { time: '17:00', available: true },
  { time: '18:30', available: true }
];

const DECEMBER_2026_AVAILABLE_DAYS = new Set([
  1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 14, 15, 16, 17, 18, 19
]);

export function getSlotsForDate(date) {
  const isDecemberDemoDate = date.year === 2026 && date.month === 11;
  const isAvailableDate = !isDecemberDemoDate || DECEMBER_2026_AVAILABLE_DAYS.has(date.day);

  return DEMO_SLOTS.map((slot) => ({
    ...slot,
    available: slot.available && isAvailableDate
  }));
}