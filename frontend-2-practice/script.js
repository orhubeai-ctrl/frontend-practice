'use strict';

const MONTHS_NOMINATIVE = [
  'январь', 'февраль', 'март', 'апрель', 'май', 'июнь',
  'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'
];

const MONTHS_GENITIVE = [
  'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
];

const DAYS_OF_WEEK = [
  'Воскресенье', 'Понедельник', 'Вторник', 'Среда',
  'Четверг', 'Пятница', 'Суббота'
];

const WEEKDAYS_SHORT = ['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'ВС'];
const DECEMBER_AVAILABLE_DAYS = new Set([
  1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 14, 15, 16, 17, 18, 19
]);

const BASE_SLOTS = [
  { time: '10:00', period: 'УТРО' },
  { time: '11:00', period: 'УТРО' },
  { time: '12:00', period: 'ДЕНЬ' },
  { time: '13:00', period: 'ДЕНЬ' },
  { time: '14:00', period: 'ДЕНЬ' },
  { time: '15:30', period: 'ДЕНЬ' },
  { time: '17:00', period: 'ВЕЧЕР' },
  { time: '18:30', period: 'ВЕЧЕР' }
];

const BUSY_SLOTS = {
  '2026-12-05': ['13:00']
};

const today = getStartOfDay(new Date());
const preferredDate = new Date(2026, 11, 5);
const initialDate = isDateSelectable(
  preferredDate.getDate(),
  preferredDate.getMonth(),
  preferredDate.getFullYear(),
  today
) ? preferredDate : findNextSelectableDate(today);

const state = {
  currentMonth: initialDate.getMonth(),
  currentYear: initialDate.getFullYear(),
  selectedDay: initialDate.getDate(),
  selectedDate: initialDate,
  selectedTime: '14:00',
  slots: []
};

const elements = {};

function getStartOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function compareDates(date1, date2) {
  const first = new Date(date1.getFullYear(), date1.getMonth(), date1.getDate()).getTime();
  const second = new Date(date2.getFullYear(), date2.getMonth(), date2.getDate()).getTime();

  if (first < second) return -1;
  if (first > second) return 1;
  return 0;
}

function isDateSelectable(day, month, year, currentDate) {
  const date = new Date(year, month, day);

  if (compareDates(date, currentDate) < 0) {
    return false;
  }

  if (year === 2026 && month === 11) {
    return DECEMBER_AVAILABLE_DAYS.has(day);
  }

  return true;
}

function findNextSelectableDate(startDate) {
  const date = getStartOfDay(startDate);

  for (let index = 0; index < 370; index += 1) {
    if (isDateSelectable(date.getDate(), date.getMonth(), date.getFullYear(), startDate)) {
      return new Date(date);
    }

    date.setDate(date.getDate() + 1);
  }

  return new Date(startDate);
}

function buildCalendarGrid(year, month) {
  const firstDay = new Date(year, month, 1);
  const firstWeekday = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const totalCells = Math.ceil((firstWeekday + daysInMonth) / 7) * 7;
  const firstCellDate = new Date(year, month, 1 - firstWeekday);
  const weeks = [];

  for (let index = 0; index < totalCells; index += 1) {
    const date = new Date(firstCellDate);
    date.setDate(firstCellDate.getDate() + index);

    if (index % 7 === 0) {
      weeks.push([]);
    }

    weeks[weeks.length - 1].push(date);
  }

  return weeks;
}

function getDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return year + '-' + month + '-' + day;
}

function formatDate(date) {
  return DAYS_OF_WEEK[date.getDay()] + ', ' +
    date.getDate() + ' ' +
    MONTHS_GENITIVE[date.getMonth()] + ' ' +
    date.getFullYear() + ' года';
}

function renderCalendar() {
  elements.monthTitle.textContent =
    MONTHS_NOMINATIVE[state.currentMonth][0].toUpperCase() +
    MONTHS_NOMINATIVE[state.currentMonth].slice(1) +
    ' ' + state.currentYear;

  const weekdayMarkup = WEEKDAYS_SHORT
    .map(day => '<span class="weekday">' + day + '</span>')
    .join('');

  const weeks = buildCalendarGrid(state.currentYear, state.currentMonth);
  const daysMarkup = weeks.flat().map(date => {
    const isCurrentMonth = date.getMonth() === state.currentMonth &&
      date.getFullYear() === state.currentYear;
    const selectable = isCurrentMonth && isDateSelectable(
      date.getDate(),
      date.getMonth(),
      date.getFullYear(),
      today
    );
    const selected = state.selectedDate &&
      compareDates(date, state.selectedDate) === 0;
    const classes = ['day'];

    if (!isCurrentMonth) classes.push('muted');
    if (selected) classes.push('selected');

    const disabledAttribute = selectable ? '' : ' disabled';
    const pressedAttribute = selected ? 'true' : 'false';
    const label = formatDate(date);

    return '<button class="' + classes.join(' ') + '" type="button"' +
      ' data-date="' + getDateKey(date) + '"' +
      ' aria-label="' + label + '"' +
      ' aria-pressed="' + pressedAttribute + '"' +
      disabledAttribute + '>' +
      date.getDate() +
      '</button>';
  }).join('');

  elements.calendar.innerHTML = weekdayMarkup + daysMarkup;

  elements.calendar.querySelectorAll('.day:not(:disabled)').forEach(button => {
    button.addEventListener('click', onDayClick);
  });
}

function getSlotsForDate(date) {
  const dateKey = getDateKey(date);
  const busyTimes = BUSY_SLOTS[dateKey] || [];

  return BASE_SLOTS.map(slot => ({
    time: slot.time,
    period: slot.period,
    available: !busyTimes.includes(slot.time)
  }));
}

function renderTimeSlots() {
  state.slots = getSlotsForDate(state.selectedDate);

  elements.selectedDayCaption.textContent =
    'ВЫБРАНО ' + state.selectedDay + ' ' +
    MONTHS_GENITIVE[state.selectedDate.getMonth()].toUpperCase();

  elements.selectedDateText.textContent = formatDate(state.selectedDate);

  const periods = ['УТРО', 'ДЕНЬ', 'ВЕЧЕР'];
  elements.slotPeriods.innerHTML = periods.map(period => {
    const periodSlots = state.slots.filter(slot => slot.period === period);

    const slotsMarkup = periodSlots.map(slot => {
      const selected = slot.time === state.selectedTime && slot.available;
      const classes = ['time-slot'];

      if (!slot.available) classes.push('booked');
      if (selected) classes.push('selected');

      return '<button class="' + classes.join(' ') + '" type="button"' +
        ' data-time="' + slot.time + '"' +
        ' aria-pressed="' + (selected ? 'true' : 'false') + '"' +
        (slot.available ? '' : ' disabled') + '>' +
        slot.time +
        '</button>';
    }).join('');

    return '<div class="time-period">' +
      '<h3>' + period + '</h3>' +
      '<div class="time-grid">' + slotsMarkup + '</div>' +
      '</div>';
  }).join('');

  elements.slotPeriods.querySelectorAll('.time-slot:not(:disabled)').forEach(button => {
    button.addEventListener('click', onTimeSlotClick);
  });
}

function updateBottomBar() {
  elements.bottomSelectedDate.textContent = formatDate(state.selectedDate);
  elements.bottomSelectedTime.textContent = state.selectedTime || 'Не выбрано';
  elements.continueButton.disabled = !state.selectedTime;
}

function updatePage() {
  renderCalendar();
  renderTimeSlots();
  updateBottomBar();
}

function onDayClick(event) {
  const dateParts = event.currentTarget.dataset.date.split('-').map(Number);
  const selectedDate = new Date(dateParts[0], dateParts[1] - 1, dateParts[2]);

  if (!isDateSelectable(
    selectedDate.getDate(),
    selectedDate.getMonth(),
    selectedDate.getFullYear(),
    today
  )) {
    return;
  }

  state.selectedDate = selectedDate;
  state.selectedDay = selectedDate.getDate();
  state.currentMonth = selectedDate.getMonth();
  state.currentYear = selectedDate.getFullYear();
  state.selectedTime = null;

  elements.continueMessage.textContent = '';
  updatePage();
}

function onTimeSlotClick(event) {
  state.selectedTime = event.currentTarget.dataset.time;
  elements.continueMessage.textContent = '';
  renderTimeSlots();
  updateBottomBar();
}

function setupMonthNavigation() {
  document.querySelectorAll('[data-month-shift]').forEach(button => {
    button.addEventListener('click', event => {
      const shift = Number(event.currentTarget.dataset.monthShift);
      const nextMonth = new Date(state.currentYear, state.currentMonth + shift, 1);

      state.currentMonth = nextMonth.getMonth();
      state.currentYear = nextMonth.getFullYear();

      renderCalendar();
    });
  });
}

function setupContinueButton() {
  elements.continueButton.addEventListener('click', () => {
    if (!state.selectedTime) {
      elements.continueMessage.textContent = 'Сначала выберите свободное время.';
      return;
    }

    elements.continueMessage.textContent =
      'Выбрано: ' + formatDate(state.selectedDate) + ' • ' + state.selectedTime;
  });
}

function init() {
  elements.monthTitle = document.querySelector('#month-title');
  elements.calendar = document.querySelector('#calendar');
  elements.selectedDayCaption = document.querySelector('#selected-day-caption');
  elements.selectedDateText = document.querySelector('#selected-date-text');
  elements.slotPeriods = document.querySelector('#slot-periods');
  elements.bottomSelectedDate = document.querySelector('#bottom-selected-date');
  elements.bottomSelectedTime = document.querySelector('#bottom-selected-time');
  elements.continueButton = document.querySelector('#continue-button');
  elements.continueMessage = document.querySelector('#continue-message');

  if (Object.values(elements).some(element => !element)) {
    return;
  }

  setupMonthNavigation();
  setupContinueButton();
  updatePage();
}

document.addEventListener('DOMContentLoaded', init);
