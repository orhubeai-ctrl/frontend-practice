const TIMES = [
  '09:00', '10:30', '12:00', '13:30',
  '15:00', '16:30', '18:00', '19:30'
];

export function buildSlots(date) {
  if (!date) return [];

  const dayNumber = date.getDate() + date.getMonth();
  const busySlots = new Set([
    dayNumber % TIMES.length,
    (dayNumber + 3) % TIMES.length,
    (dayNumber + 5) % TIMES.length
  ]);

  return TIMES.map((time, index) => ({
    time,
    available: !busySlots.has(index)
  }));
}