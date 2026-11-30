export default function TimeSlots({
  slots,
  selectedTime,
  onSelectTime,
  hasDate,
  selectedDate,
  loading,
  error,
  onRetry
}) {
  const dateTitle = selectedDate
    ? selectedDate.toLocaleDateString('ru-RU', {
        weekday: 'long',
        day: 'numeric',
        month: 'long'
      })
    : 'Сначала выберите дату';

  const periods = [
    { name: 'УТРО', start: 0, end: 12 },
    { name: 'ДЕНЬ', start: 12, end: 17 },
    { name: 'ВЕЧЕР', start: 17, end: 24 }
  ].map((period) => ({
    ...period,
    items: slots.filter((slot) => {
      const hour = Number(slot.time.split(':')[0]);
      return hour >= period.start && hour < period.end;
    })
  })).filter((period) => period.items.length > 0);

  return (
    <section className="time-section" aria-labelledby="time-title">
      <div className="section-heading time-heading">
        <div>
          <p className="eyebrow">ДОСТУПНЫЕ СЛОТЫ</p>
          <h2 id="time-title">{dateTitle}</h2>
        </div>
      </div>

      {!hasDate && (
        <p className="empty-slots">
          Выберите день в календаре, чтобы посмотреть свободное время.
        </p>
      )}

      {hasDate && loading && (
        <div className="loading-message" role="status">Загрузка слотов…</div>
      )}

      {hasDate && error && (
        <div className="error-message" role="alert">
          <p>{error}</p>
          <button className="retry-button" type="button" onClick={onRetry}>
            Повторить загрузку
          </button>
        </div>
      )}

      {hasDate && !loading && !error && (
        <>
          {periods.length > 0 ? (
            <div className="slot-periods">
              {periods.map((period) => (
                <div className="time-period" key={period.name}>
                  <h3>{period.name}</h3>
                  <div className="time-grid">
                    {period.items.map((slot) => (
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
                </div>
              ))}
            </div>
          ) : (
            <p className="empty-slots">На эту дату пока нет доступного времени.</p>
          )}

          <div className="legend">
            <span><i className="legend-dot free" /> Свободно</span>
            <span><i className="legend-dot busy" /> Занято</span>
          </div>
        </>
      )}
    </section>
  );
}