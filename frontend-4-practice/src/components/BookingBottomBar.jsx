import { formatSelectedDate } from '../data/date.js';

export default function BookingBottomBar({ selectedDate, selectedTime }) {
  return (
    <div className="booking-bottom" aria-live="polite">
      <div className="bottom-date">
        <span className="bottom-label">ВЫБРАННАЯ ДАТА</span>
        <strong>{formatSelectedDate(selectedDate)}</strong>
      </div>
      <div className="bottom-time">
        <span className="bottom-label">ВЫБРАННОЕ ВРЕМЯ</span>
        <strong>{selectedTime || 'Время не выбрано'}</strong>
      </div>
    </div>
  );
}