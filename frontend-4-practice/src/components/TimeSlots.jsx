export default function TimeSlots({
  slots,
  selectedTime,
  onSelectTime,
  hasDate,
  loading,
  error,
  onRetry
}) {
  return (
    <div className="time-section">
      <div className="section-heading time-heading">
        <div>
          <p className="eyebrow">ДОСТУПНОЕ ВРЕМЯ</p>
          <h2>{hasDate ? 'Свободное время' : 'Выберите дату'}</h2>
        </div>
      </div>

      {!hasDate && <p className="empty-slots">Выберите день в календаре, чтобы увидеть свободные часы.</p>}

      {hasDate && loading && <p className="loading-message">Загрузка слотов…</p>}

      {hasDate && error && (
        <div className="error-message">
          <p>{error}</p>
          <button className="retry-button" type="button" onClick={onRetry}>Повторить</button>
        </div>
      )}

      {hasDate && !loading && !error && (
        <>
          <div className="time-grid">
            {slots.map((slot) => (
              <button
                className={[
                  'time-slot',
                  !slot.available ? 'booked' : '',
                  selectedTime === slot.time ? 'selected' : ''
                ].filter(Boolean).join(' ')}
                type="button"
                key={slot.time}
                disabled={!slot.available}
                aria-pressed={selectedTime === slot.time}
                onClick={() => onSelectTime(slot.time)}
              >
                {slot.time}
              </button>
            ))}
          </div>
          <div className="legend">
            <span><i className="legend-dot free" /> Свободно</span>
            <span><i className="legend-dot busy" /> Занято</span>
          </div>
        </>
      )}
    </div>
  );
}