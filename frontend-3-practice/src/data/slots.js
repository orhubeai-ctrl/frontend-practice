const TIMES = [
  { time: '10:00', available: true },
  { time: '11:00', available: true },
  { time: '12:00', available: true },
  { time: '13:00', available: false },
  { time: '14:00', available: true },
  { time: '15:30', available: true },
  { time: '17:00', available: true },
  { time: '18:30', available: true }
];

export function buildSlots(date) {
  if (!date) return [];
  return TIMES.map((slot) => ({ ...slot }));
}