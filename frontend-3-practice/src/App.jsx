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
  const [continueMessage, setContinueMessage] = useState('');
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
    setContinueMessage('');
    setSlots([]);
  }

  function handleDayClick(date) {
    if (date.getMonth() !== currentMonth || date.getFullYear() !== currentYear) return;

    const day = date.getDate();
    const isSelectable = date >= today;

    if (!isSelectable) return;

    setSelectedDay(day);
    setSelectedTime(null);
    setContinueMessage('');
    setSlots(buildSlots(date));
  }

  function handleTimeClick(time) {
    const slot = slots.find((item) => item.time === time);
    if (!slot || !slot.available) return;

    setSelectedTime(time);
    setContinueMessage('');
  }

  function handleContinue() {
    if (!selectedDate || !selectedTime) return;
    setContinueMessage('Дата и время выбраны. Следующий шаг — контактные данные.');
  }

  return (
    <>
      <SiteHeader />
      <main className="main" id="main">
        <div className="page-top">
          <a className="back-link" href="#main">← Назад к выбору барбера</a>
          <span className="step">ШАГ 4 ИЗ 6</span>
        </div>

        <section className="booking">
          <div className="intro">
            <p className="eyebrow">ОНЛАЙН-ЗАПИСЬ</p>
            <h1>Выберите дату<br />и время</h1>
            <p className="intro-text">
              Выберите удобное время для визита в барбершоп.
            </p>

            <div className="service-card" id="service">
              <div className="service-icon">✂</div>
              <div>
                <p className="service-name">Мужская стрижка</p>
                <p className="service-details">Продолжительность: 1 час</p>
              </div>
            </div>

            <div className="master" id="master">
              <div>
                <p className="master-label">ВАШ БАРБЕР</p>
                <p className="master-name">Выбранный барбер</p>
              </div>
            </div>
          </div>

          <div className="booking-panel" id="booking">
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
              onContinue={handleContinue}
              continueMessage={continueMessage}
            />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}