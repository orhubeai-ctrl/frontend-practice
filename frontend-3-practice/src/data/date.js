export const MONTHS_NOMINATIVE = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
];

export const MONTHS_GENITIVE = [
  'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
];

export const DAYS_OF_WEEK = [
  'Воскресенье', 'Понедельник', 'Вторник', 'Среда',
  'Четверг', 'Пятница', 'Суббота'
];

const DECEMBER_2026_UNAVAILABLE_DAYS = new Set([6, 13, 20]);

export function compareDates(date1, date2) {
  const first = new Date(date1.getFullYear(), date1.getMonth(), date1.getDate()).getTime();
  const second = new Date(date2.getFullYear(), date2.getMonth(), date2.getDate()).getTime();
  return first < second ? -1 : first > second ? 1 : 0;
}

export function isDateSelectable(date, today) {
  const currentDay = today instanceof Date
    ? new Date(today.getFullYear(), today.getMonth(), today.getDate())
    : new Date(today.year, today.month, today.day);

  if (compareDates(date, currentDay) < 0) return false;

  if (
    date.getFullYear() === 2026 &&
    date.getMonth() === 11 &&
    DECEMBER_2026_UNAVAILABLE_DAYS.has(date.getDate())
  ) {
    return false;
  }

  return true;
}

export function buildCalendarGrid(year, month) {
  const firstDay = new Date(year, month, 1);
  const mondayOffset = (firstDay.getDay() + 6) % 7;
  const gridStart = new Date(year, month, 1 - mondayOffset);

  return Array.from({ length: 42 }, (_, index) => new Date(
    gridStart.getFullYear(),
    gridStart.getMonth(),
    gridStart.getDate() + index
  ));
}

export function formatSelectedDate(date) {
  if (!date) return 'Дата не выбрана';

  return (
    DAYS_OF_WEEK[date.getDay()] +
    ', ' +
    date.getDate() +
    ' ' +
    MONTHS_GENITIVE[date.getMonth()] +
    ' ' +
    date.getFullYear() +
    ' года'
  );
}