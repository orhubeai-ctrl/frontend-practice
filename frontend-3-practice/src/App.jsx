import { useMemo, useState } from 'react';
import SiteHeader from './components/SiteHeader.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import CalendarHeader from './components/CalendarHeader.jsx';
import CalendarGrid from './components/CalendarGrid.jsx';
import TimeSlots from './components/TimeSlots.jsx';
import BookingBottomBar from './components/BookingBottomBar.jsx';
import { buildCalendarGrid } from './data/date.js';
import { buildSlots } from './data/slots.js';
import './styles.css';

export default function App() {
  const [today] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  });

  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDay, setSelectedDay] = useState(today.getDate());
  const [selectedTime, setSelectedTime] = useState(null);
  const [slots, setSlots] = useState(() => buildSlots(today));

  const calendarDays = useMemo(
    () => buildCalendarGrid(currentYear, currentMonth),
    [currentYear, currentMonth]
  );

  const selectedDate = selectedDay === null
    ? null
    : new Date(currentYear, currentMonth, selectedDay);

  function handleMonthChange(direction) {
    const nextMonth = new Date(currentYear, currentMonth + direction, 1);

    setCurrentMonth(nextMonth.getMonth());
    setCurrentYear(nextMonth.getFullYear());
    setSelectedDay(null);
    setSelectedTime(null);
    setSlots([]);
  }

  function handleDayClick(date) {
    if (date.getMonth() !== currentMonth || date.getFullYear() !== currentYear) return;

    const day = date.getDate();
    const isSelectable = date >= today;

    if (!isSelectable) return;

    setSelectedDay(day);
    setSelectedTime(null);
    setSlots(buildSlots(date));
  }

  function handleTimeClick(time) {
    const slot = slots.find((item) => item.time === time);
    if (!slot || !slot.available) return;

    setSelectedTime(time);
  }

  return (
    <>
      <SiteHeader />
      <main className="main" id="main">
        <div className="page-top">
          <a className="back-link" href="#main">← Назад к выбору мастера</a>
          <span className="step">ШАГ 3 ИЗ 5</span>
        </div>

        <section className="booking">
          <div className="intro">
            <p className="eyebrow">ОНЛАЙН-ЗАПИСЬ</p>
            <h1>Выберите дату<br />и время</h1>
            <p className="intro-text">
              Остался всего один шаг до вашей встречи с красотой.
            </p>

            <div className="service-card" id="service">
              <div className="service-icon">✦</div>
              <div>
                <p className="service-name">Японский эстетический маникюр P.Shine</p>
                <p className="service-details">Продолжительность: 1 ч 30 мин</p>
              </div>
            </div>

            <div className="master" id="master">
              <div className="master-avatar">А</div>
              <div>
                <p className="master-label">ВАШ МАСТЕР</p>
                <p className="master-name">Анна Смирнова</p>
              </div>
            </div>
          </div>

          <div className="booking-panel">
            <div className="calendar-section">
              <CalendarHeader
                month={currentMonth}
                year={currentYear}
                onMonthChange={handleMonthChange}
              />
              <CalendarGrid
                days={calendarDays}
                month={currentMonth}
                year={currentYear}
                today={today}
                selectedDay={selectedDay}
                onDayClick={handleDayClick}
              />
            </div>

            <TimeSlots
              slots={slots}
              selectedTime={selectedTime}
              onSelectTime={handleTimeClick}
              hasDate={selectedDay !== null}
            />

            <BookingBottomBar
              selectedDate={selectedDate}
              selectedTime={selectedTime}
            />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}