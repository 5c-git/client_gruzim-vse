import './recall.scss';
import flatpickr from 'flatpickr';
import { Russian } from 'flatpickr/dist/l10n/ru';

// Логика подъёма label над заполненным полем живёт в recall.scss
// (:focus-within + :placeholder-shown). JS для этого больше не нужен.

const datepicker = document.querySelector('.recall__input--date');

if (datepicker) {
  const datepickerFooter = document.createElement('div');
  datepickerFooter.classList.add('flatpickr-calendar__footer');

  const resetButton = document.createElement('button');
  resetButton.type = 'button';
  resetButton.classList.add('button');
  resetButton.textContent = 'Сбросить';

  datepickerFooter.append(resetButton);

  const picker = flatpickr('.recall__input--date', {
    locale: Russian,
    minDate: 'today',
    dateFormat: 'd.m.Y',
    disableMobile: true,
    allowInput: true,
  });

  picker.calendarContainer.append(datepickerFooter);

  resetButton.addEventListener('click', () => {
    picker.clear();
  });
}

const timepicker = document.querySelector('.recall__input--time');

if (timepicker) {
  const timepickerFooter = document.createElement('div');
  timepickerFooter.classList.add('flatpickr-calendar__footer');

  const resetButton = document.createElement('button');
  resetButton.type = 'button';
  resetButton.classList.add('button');
  resetButton.textContent = 'Сбросить';

  timepickerFooter.append(resetButton);

  const picker = flatpickr('.recall__input--time', {
    locale: Russian,
    enableTime: true,
    noCalendar: true,
    dateFormat: 'H:i',
    time_24hr: true,
    disableMobile: true,
    allowInput: true,
  });

  picker.calendarContainer.append(timepickerFooter);

  resetButton.addEventListener('click', () => {
    picker.clear();
  });
}
