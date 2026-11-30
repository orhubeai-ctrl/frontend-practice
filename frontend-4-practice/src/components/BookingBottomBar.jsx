import { formatSelectedDate } from '../data/date.js';

export default function BookingBottomBar({
  selectedDate,
  selectedTime,
  onContinue,
  continueMessage
}) {
  return (
    <div className="booking-bottom" aria-live="polite">
      <div className="bottom-selection">
        <div className="bottom-date">
          <span className="bottom-label">ВЫБРАННАЯ ДАТА</span>
          <strong>{formatSelectedDate(selectedDate)}</strong>
        </div>
        <div className="bottom-time">
          <span className="bottom-label">ВЫБРАННОЕ ВРЕМЯ</span>
          <strong>{selectedTime || 'Время не выбрано'}</strong>
        </div>
      </div>
      <div className="bottom-action">
        <a className="back-button" href="#master">Назад</a>
        <button
          className="continue-button"
          type="button"
          disabled={!selectedDate || !selectedTime}
          onClick={onContinue}
        >
          Продолжить <span>→</span>
        </button>
        {continueMessage && <p className="continue-message">{continueMessage}</p>}
      </div>
    </div>
  );
}