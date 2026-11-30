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

export function buildCalendarGrid(year, month) {
  const firstDay = new Date(year, month, 1);
  const mondayOffset = (firstDay.getDay() + 6) % 7;
  const gridStart = new Date(year, month, 1 - mondayOffset);

  return Array.from({ length: 42 }, (_, index) => {
    return new Date(
      gridStart.getFullYear(),
      gridStart.getMonth(),
      gridStart.getDate() + index
    );
  });
}

export function isDateSelectable(date, today) {
  const dateValue = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
  const todayValue = new Date(today.year, today.month, today.day).getTime();

  return dateValue >= todayValue;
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
    date.getFullYear()
  );
}