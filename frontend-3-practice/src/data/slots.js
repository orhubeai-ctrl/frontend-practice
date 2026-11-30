const TIMES = [
  '10:00', '11:00', '12:00', '13:00',
  '14:00', '15:00', '16:00', '17:00'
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