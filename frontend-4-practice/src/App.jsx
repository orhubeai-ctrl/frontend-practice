import { useEffect, useMemo, useRef, useState } from 'react';
import { fetchToday, fetchSlots } from './api.js';
import { buildCalendarGrid } from './data/date.js';
import SiteHeader from './components/SiteHeader.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import CalendarHeader from './components/CalendarHeader.jsx';
import CalendarGrid from './components/CalendarGrid.jsx';
import TimeSlots from './components/TimeSlots.jsx';
import BookingBottomBar from './components/BookingBottomBar.jsx';
import './styles.css';

export default function App() {
  const [today, setToday] = useState(null);
  const [todayLoading, setTodayLoading] = useState(true);
  const [todayError, setTodayError] = useState('');
  const [todayAttempt, setTodayAttempt] = useState(0);

  const [currentMonth, setCurrentMonth] = useState(null);
  const [currentYear, setCurrentYear] = useState(null);
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [continueMessage, setContinueMessage] = useState('');

  const [slots, setSlots] = useState([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [slotsError, setSlotsError] = useState('');
  const [slotsAttempt, setSlotsAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function loadToday() {
      setTodayLoading(true);
      setTodayError('');

      try {
        const data = await fetchToday();

        if (cancelled) return;

        setToday(data);
        setCurrentMonth(data.month);
        setCurrentYear(data.year);
        setSelectedDay(data.day);
        setSelectedTime(null);
        setSlots([]);
        setSlotsError('');
        setSlotsLoading(true);
      } catch (error) {
        if (!cancelled) {
          setTodayError(error.message);
        }
      } finally {
        if (!cancelled) {
          setTodayLoading(false);
        }
      }
    }

    loadToday();

    return () => {
      cancelled = true;
    };
  }, [todayAttempt]);

  const selectedDateKey = selectedDay === null || currentMonth === null || currentYear === null
    ? null
    : currentYear + '-' + currentMonth + '-' + selectedDay;
  const latestSelectedDateKey = useRef(selectedDateKey);
  latestSelectedDateKey.current = selectedDateKey;

  useEffect(() => {
    if (!today || !selectedDateKey) {
      setSlots([]);
      setSlotsLoading(false);
      setSlotsError('');
      return undefined;
    }

    const requestedDate = {
      day: selectedDay,
      month: currentMonth,
      year: currentYear
    };

    let cancelled = false;

    async function loadSlots() {
      setSlotsLoading(true);
      setSlotsError('');
      setSlots([]);

      const requestKey = selectedDateKey;

      try {
        const data = await fetchSlots(requestedDate);

        if (cancelled) return;

        const responseKey = data.date.year + '-' + data.date.month + '-' + data.date.day;

        if (responseKey !== latestSelectedDateKey.current) return;

        setSlots(data.slots);
      } catch (error) {
        if (!cancelled && requestKey === latestSelectedDateKey.current) {
          setSlotsError(error.message);
        }
      } finally {
        if (!cancelled && requestKey === latestSelectedDateKey.current) {
          setSlotsLoading(false);
        }
      }
    }

    loadSlots();

    return () => {
      cancelled = true;
    };
  }, [today, selectedDateKey, currentMonth, currentYear, selectedDay, slotsAttempt]);

  const calendarDays = useMemo(() => {
    if (currentMonth === null || currentYear === null) return [];
    return buildCalendarGrid(currentYear, currentMonth);
  }, [currentMonth, currentYear]);

  const selectedDate = selectedDay === null || currentMonth === null || currentYear === null
    ? null
    : new Date(currentYear, currentMonth, selectedDay);

  function handleMonthChange(direction) {
    if (currentMonth === null || currentYear === null) return;

    const nextMonth = new Date(currentYear, currentMonth + direction, 1);

    setCurrentMonth(nextMonth.getMonth());
    setCurrentYear(nextMonth.getFullYear());
    setSelectedDay(null);
    setSelectedTime(null);
    setContinueMessage('');
    setSlots([]);
    setSlotsError('');
    setSlotsLoading(false);
  }

  function handleDayClick(date) {
    if (!today) return;

    const todayDate = new Date(today.year, today.month, today.day);
    const clickedDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());

    if (clickedDate < todayDate) return;
    if (date.getMonth() !== currentMonth || date.getFullYear() !== currentYear) return;

    setSelectedDay(date.getDate());
    setSelectedTime(null);
    setContinueMessage('');
    setSlots([]);
    setSlotsError('');
    setSlotsLoading(true);
  }

  function handleTimeClick(time) {
    const slot = slots.find((item) => item.time === time);

    if (!slot || !slot.available || slotsLoading) return;

    setSelectedTime(time);
    setContinueMessage('');
  }

  function handleContinue() {
    if (!selectedDate || !selectedTime) return;
    setContinueMessage('Дата и время выбраны. Следующий шаг — контактные данные.');
  }

  if (todayLoading) {
    return <div className="page-status">Загрузка…</div>;
  }

  if (todayError) {
    return (
      <div className="page-status">
        <div className="error-message">
          <p>{todayError}</p>
          <button className="retry-button" type="button" onClick={() => setTodayAttempt((value) => value + 1)}>
            Повторить
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <SiteHeader />
      <main className="main" id="main">
        <div className="page-top">
          <a className="back-link" href="#master">← Назад к выбору барбера</a>
          <span className="step">ШАГ 4 ИЗ 6</span>
        </div>

        <section className="booking">
          <div className="intro">
            <p className="eyebrow">CUT / CLUB · БАРБЕРШОП</p>
            <h1>Выберите дату<br />и время</h1>
            <p className="intro-text">
              Выберите подходящую дату и свободное время для посещения CUT / CLUB.
            </p>

            <div className="service-card" id="service">
              <div className="service-icon">✂</div>
              <div>
                <p className="card-caption">ВЫБРАННАЯ УСЛУГА</p>
                <p className="service-name">Мужская стрижка</p>
                <p className="service-details">Продолжительность: 60 минут</p>
              </div>
            </div>

            <div className="master" id="master">
              <div>
                <p className="master-label">ВАШ БАРБЕР</p>
                <p className="master-name">Барбер выбран на предыдущем шаге</p>
              </div>
            </div>
          </div>

          <div className="booking-panel" id="booking">
            <div className="panel-caption">ВЫБОР ДАТЫ И ВРЕМЕНИ</div>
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
              selectedDate={selectedDate}
              loading={slotsLoading}
              error={slotsError}
              onRetry={() => setSlotsAttempt((value) => value + 1)}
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