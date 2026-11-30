function groupSlots(slots) {
  return [
    { name: 'УТРО', items: slots.filter((slot) => Number(slot.time.slice(0, 2)) < 12) },
    { name: 'ДЕНЬ', items: slots.filter((slot) => Number(slot.time.slice(0, 2)) >= 12 && Number(slot.time.slice(0, 2)) < 17) },
    { name: 'ВЕЧЕР', items: slots.filter((slot) => Number(slot.time.slice(0, 2)) >= 17) }
  ].filter((period) => period.items.length > 0);
}

export default function TimeSlots({ slots, selectedTime, onSelectTime, hasDate }) {
  const periods = groupSlots(slots);

  return (
    <section className="time-section" aria-labelledby="time-title">
      <div className="section-heading time-heading">
        <div>
          <p className="eyebrow">ДОСТУПНОЕ ВРЕМЯ</p>
          <h2 id="time-title">Свободное время</h2>
        </div>
      </div>

      {hasDate ? (
        <>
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
          <div className="legend">
            <span><i className="legend-dot free" /> Свободно</span>
            <span><i className="legend-dot busy" /> Занято</span>
          </div>
        </>
      ) : (
        <p className="empty-slots">Выберите день в календаре, чтобы увидеть свободные часы.</p>
      )}
    </section>
  );
}