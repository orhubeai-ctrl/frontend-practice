import { isDateSelectable } from '../data/date.js';

const WEEKDAYS = ['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'ВС'];

export default function CalendarGrid({
  days,
  month,
  year,
  today,
  selectedDay,
  onDayClick
}) {
  return (
    <div className="calendar" aria-label="Календарь">
      {WEEKDAYS.map((weekday) => (
        <span className="weekday" key={weekday}>{weekday}</span>
      ))}

      {days.map((date) => {
        const isCurrentMonth = date.getMonth() === month && date.getFullYear() === year;
        const isSelected = isCurrentMonth && date.getDate() === selectedDay;
        const isSelectable = isCurrentMonth &&
          isDateSelectable(date.getDate(), date.getMonth(), date.getFullYear(), today);

        const classNames = [
          'day',
          !isCurrentMonth ? 'muted' : '',
          isSelected ? 'selected' : ''
        ].filter(Boolean).join(' ');

        return (
          <button
            className={classNames}
            type="button"
            key={date.getFullYear() + '-' + date.getMonth() + '-' + date.getDate()}
            disabled={!isSelectable}
            aria-pressed={isSelected}
            aria-label={date.toLocaleDateString('ru-RU')}
            onClick={() => onDayClick(date)}
          >
            {date.getDate()}
          </button>
        );
      })}
    </div>
  );
}