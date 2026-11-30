import { MONTHS_NOMINATIVE } from '../data/date.js';

export default function CalendarHeader({ month, year, onMonthChange }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">ДАТА ВИЗИТА</p>
        <h2>{MONTHS_NOMINATIVE[month]} {year}</h2>
      </div>
      <div className="month-controls">
        <button
          className="arrow"
          type="button"
          aria-label="Предыдущий месяц"
          onClick={() => onMonthChange(-1)}
        >
          ‹
        </button>
        <button
          className="arrow"
          type="button"
          aria-label="Следующий месяц"
          onClick={() => onMonthChange(1)}
        >
          ›
        </button>
      </div>
    </div>
  );
}