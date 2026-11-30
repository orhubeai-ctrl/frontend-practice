import { useMemo, useState } from 'react';
import SiteHeader from './components/SiteHeader.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import CalendarHeader from './components/CalendarHeader.jsx';
import CalendarGrid from './components/CalendarGrid.jsx';
import TimeSlots from './components/TimeSlots.jsx';
import BookingBottomBar from './components/BookingBottomBar.jsx';
import { buildCalendarGrid, isDateSelectable } from './data/date.js';
import { buildSlots } from './data/slots.js';
import './styles.css';

const DEFAULT_DATE = new Date(2026, 11, 5);

export default function App() {
  const [today] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  });

  const [currentMonth, setCurrentMonth] = useState(DEFAULT_DATE.getMonth());
  const [currentYear, setCurrentYear] = useState(DEFAULT_DATE.getFullYear());
  const [selectedDay, setSelectedDay] = useState(DEFAULT_DATE.getDate());
  const [selectedTime, setSelectedTime] = useState('14:00');
  const [continueMessage, setContinueMessage] = useState('');
  const [slots, setSlots] = useState(() => buildSlots(DEFAULT_DATE));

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
    const todayDate = {
      day: today.getDate(),
      month: today.getMonth(),
      year: today.getFullYear()
    };

    if (!isDateSelectable(date, todayDate)) return;
    if (date.getMonth() !== currentMonth || date.getFullYear() !== currentYear) return;

    setSelectedDay(date.getDate());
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
          <a className="back-link" href="#master">← Назад к выбору мастера</a>
          <span className="step">ШАГ 4 ИЗ 6</span>
        </div>

        <section className="booking">
          <div className="intro">
            <p className="eyebrow">ТВОЙ СТИЛЬ. ТВОИ ПРАВИЛА.</p>
            <h1>Выберите дату<br />и время</h1>
            <p className="intro-text">
              Укажите удобный день и свободное время для посещения CUT / CLUB.
            </p>

            <div className="service-card" id="service">
              <div className="service-icon">✂</div>
              <div>
                <p className="card-caption">ВЫБРАННАЯ УСЛУГА</p>
                <p className="service-name">Мужская стрижка</p>
                <p className="service-details">45 минут · 1 800 ₽</p>
              </div>
            </div>

            <div className="master" id="master">
              <div>
                <p className="master-label">ВАШ МАСТЕР</p>
                <p className="master-name">Артём Соколов</p>
                <p className="master-details">Старший барбер · 6 лет опыта</p>
                <p className="master-specialty">Классика и современные стрижки</p>
              </div>
            </div>
          </div>

          <div className="booking-panel" id="booking">
            <div className="panel-caption">ВЫБОР ДАТЫ И ВРЕМЕНИ</div>
            <div className="calendar-section">
              <div className="calendar-description">
                <p className="eyebrow">ДАТА ПОСЕЩЕНИЯ</p>
                <p className="calendar-hint">Укажите удобный день и свободное время для посещения.</p>
              </div>
              <CalendarHeader
                month={currentMonth}
                year={currentYear}
                onMonthChange={handleMonthChange}
              />
              <CalendarGrid
                days={calendarDays}
                month={currentMonth}
                year={currentYear}
                today={{ day: today.getDate(), month: today.getMonth(), year: today.getFullYear() }}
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