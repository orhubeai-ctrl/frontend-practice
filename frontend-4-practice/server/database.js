import { isDateSelectable } from '../src/data/date.js';

const currentDate = new Date();

export const today = {
  day: currentDate.getDate(),
  month: currentDate.getMonth(),
  year: currentDate.getFullYear()
};

const TODAY_SLOTS = [
  { time: '10:00', available: true },
  { time: '11:00', available: false },
  { time: '12:00', available: true },
  { time: '13:00', available: false },
  { time: '14:00', available: true },
  { time: '15:30', available: true },
  { time: '17:00', available: true },
  { time: '18:30', available: false }
];

const OTHER_DAYS_SLOTS = [
  { time: '10:00', available: true },
  { time: '11:00', available: true },
  { time: '12:00', available: true },
  { time: '13:00', available: false },
  { time: '14:00', available: true },
  { time: '15:30', available: true },
  { time: '17:00', available: true },
  { time: '18:30', available: true }
];

export function getSlotsForDate(date) {
  const isToday =
    date.day === today.day &&
    date.month === today.month &&
    date.year === today.year;

  const source = isToday ? TODAY_SLOTS : OTHER_DAYS_SLOTS;
  const selectedDate = new Date(date.year, date.month, date.day);
  const dateIsSelectable = isDateSelectable(selectedDate, today);

  return source.map((slot) => ({
    ...slot,
    available: slot.available && dateIsSelectable
  }));
}