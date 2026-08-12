import './recall.scss';
import flatpickr from 'flatpickr';
import { Russian } from 'flatpickr/dist/l10n/ru';

// Логика для интерактивного label когда input, textarea в фокусе или не пустные.
const getFocusOnInput = (form) => {
  const recall = document.querySelector(form);
  if (recall) {
    recall.querySelectorAll('input, textarea').forEach((el) => {
      el.addEventListener('focusin', () => {
        el.parentElement.querySelector('label').classList.add('recall__label--focused');
      });

      el.addEventListener('focusout', () => {
        if (!el.value) {
          el.parentElement.querySelector('label').classList.remove('recall__label--focused');
        }
      });
    });
  }
};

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
    onChange: () => {
      if (!datepicker.value) {
        datepicker.parentElement.querySelector('label').classList.remove('recall__label--focused');
      } else {
        datepicker.parentElement.querySelector('label').classList.add('recall__label--focused');
      }
    },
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
    onChange: () => {
      if (!timepicker.value) {
        timepicker.parentElement.querySelector('label').classList.remove('recall__label--focused');
      } else {
        timepicker.parentElement.querySelector('label').classList.add('recall__label--focused');
      }
    },
  });

  picker.calendarContainer.append(timepickerFooter);

  resetButton.addEventListener('click', () => {
    picker.clear();
  });
}

export default getFocusOnInput;
