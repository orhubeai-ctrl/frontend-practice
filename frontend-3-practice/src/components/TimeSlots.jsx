export default function TimeSlots({ slots, selectedTime, onSelectTime, hasDate }) {
  return (
    <div className="time-section">
      <div className="section-heading time-heading">
        <div>
          <p className="eyebrow">ДОСТУПНОЕ ВРЕМЯ</p>
          <h2>{hasDate ? 'Выберите удобное время' : 'Сначала выберите дату'}</h2>
        </div>
      </div>

      {hasDate ? (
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
      ) : (
        <p className="empty-slots">Выберите день в календаре, чтобы увидеть свободные часы.</p>
      )}
    </div>
  );
}