import './validator.scss';

import Inputmask from 'inputmask';
import Bouncer from 'formbouncerjs';

import 'choices.js/src/styles/choices.scss';
import Choices from 'choices.js';

const validateForm = (form) => {
  const forma = document.querySelector(`${form}`);

  let validator = new Bouncer(form, {
    fieldClass: 'validator__input--error',
    errorClass: 'validator__error',
    disableSubmit: true,
    emitEvents: true,
    // messageAfterField: false,
    customValidations: {
      text(field) {
        const selector = field.classList.contains('validator__text');

        if (!selector) return false;

        const description = field.parentElement.querySelector('.validator__description');
        const cuttedSpacesValue = field.value.replace(/\s\s+/g, ' ');
        const trimmedValue = cuttedSpacesValue.trim();
        field.value = trimmedValue;

        // Разрешены только буквы и тире
        const textRegexp = new RegExp(/^([a-zA-ZА-Яа-яЁё-]+\s?)*$/);

        if (field.value.match(textRegexp)
        && field.value.length >= 2
        && field.value.length <= 225) {
          field.classList.add('validator__input--valid');
          description.classList.remove('validator__description--error');
          description.classList.add('validator__description--valid');
          return false;
        }
        field.classList.remove('validator__input--valid');
        description.classList.add('validator__description--error');
        description.classList.remove('validator__description--valid');
        return true;
      },
      textarea(field) {
        const selector = field.classList.contains('validator__textarea');

        if (!selector) return false;

        const description = field.parentElement.querySelector('.validator__description');
        const cuttedSpacesValue = field.value.replace(/\s\s+/g, ' ');
        const trimmedValue = cuttedSpacesValue.trim();
        field.value = trimmedValue;

        // Разрешены буквы, цифры, спец.символы
        const textRegexp = new RegExp(/^([a-zA-ZА-Яа-яЁё0-9-!$%^&amp;*()_+|~=`{}[\]:;;&lt;&gt;?",.@#№'&quot;«;»;/|/\\/]+\s?)*$/);

        if (field.value.match(textRegexp)
        && field.value.length >= 4
        && field.value.length <= 225) {
          field.classList.add('validator__input--valid');
          description.classList.remove('validator__description--error');
          description.classList.add('validator__description--valid');
          return false;
        }
        field.classList.remove('validator__input--valid');
        description.classList.add('validator__description--error');
        description.classList.remove('validator__description--valid');
        return true;
      },
      number(field) {
        const selector = field.classList.contains('validator__number');

        if (!selector) return false;

        const description = field.parentElement.querySelector('.validator__description');

        if (field.value.length >= 1
        && field.value.length <= 225) {
          field.classList.add('validator__input--valid');
          description.classList.remove('validator__description--error');
          description.classList.add('validator__description--valid');
          return false;
        }
        field.classList.remove('validator__input--valid');
        description.classList.add('validator__description--error');
        description.classList.remove('validator__description--valid');
        return true;
      },
      email(field) {
        const selector = field.classList.contains('validator__mail');

        if (!selector) return false;

        const description = field.parentElement.querySelector('.validator__description');
        // const cuttedSpacesValue = field.value.replace(/\s+/g, '');
        const trimmedValue = field.value.trim();
        field.value = '';
        field.value = trimmedValue;

        const regexp = new RegExp(/^([^\x00-\x20\x22\x28\x29\x2c\x2e\x3a-\x3c\x3e\x40\x5b-\x5d\x7f-\xff]+|\x22([^\x0d\x22\x5c\x80-\xff]|\x5c[\x00-\x7f])*\x22)(\x2e([^\x00-\x20\x22\x28\x29\x2c\x2e\x3a-\x3c\x3e\x40\x5b-\x5d\x7f-\xff]+|\x22([^\x0d\x22\x5c\x80-\xff]|\x5c[\x00-\x7f])*\x22))*\x40([^\x00-\x20\x22\x28\x29\x2c\x2e\x3a-\x3c\x3e\x40\x5b-\x5d\x7f-\xff]+|\x5b([^\x0d\x5b-\x5d\x80-\xff]|\x5c[\x00-\x7f])*\x5d)(\x2e([^\x00-\x20\x22\x28\x29\x2c\x2e\x3a-\x3c\x3e\x40\x5b-\x5d\x7f-\xff]+|\x5b([^\x0d\x5b-\x5d\x80-\xff]|\x5c[\x00-\x7f])*\x5d))*(\.\w{2,})+$/);
        if (field.value.match(regexp)) {
          field.classList.add('validator__input--valid');
          description.classList.remove('validator__description--error');
          description.classList.add('validator__description--valid');
          return false;
        }
        field.classList.remove('validator__input--valid');
        description.classList.add('validator__description--error');
        description.classList.remove('validator__description--valid');
        return true;
      },
      file(field) {
        const selector = field.classList.contains('validator__file-input');

        if (!selector) return false;
        // const description = field.parentElement.querySelector('.validator__description');
        const files = Object.values(field.files);

        let totalSize = 0;
        files.forEach((file) => {
          totalSize += file.size;
        });

        if (totalSize < 12582912) {
          field.classList.add('validator__input--valid');
          // description.classList.remove('validator__description--error');
          // description.classList.add('validator__description--valid');

          return false;
        }

        field.classList.remove('validator__input--valid');
        // description.classList.add('validator__description--error');
        // description.classList.remove('validator__description--valid');

        return true;
      },
      ruPhone(field) {
        const selector = field.classList.contains('validator__phone');

        if (!selector) return false;

        const description = field.parentElement.querySelector('.validator__description');

        if (field.value.length === 10) {
          field.classList.add('validator__input--valid');
          description.classList.remove('validator__description--error');
          description.classList.add('validator__description--valid');
          return false;
        }
        field.classList.remove('validator__input--valid');
        description.classList.add('validator__description--error');
        description.classList.remove('validator__description--valid');
        return true;
      },
      intPhone(field) {
        const selector = field.classList.contains('validator__country-phone');

        if (!selector) return false;

        const description = field.parentElement.querySelector('.validator__description');
        if (field.value.length === field.getAttribute('data-mask').length) {
          field.classList.add('validator__input--valid');
          description.classList.remove('validator__description--error');
          description.classList.add('validator__description--valid');
          return false;
        }
        field.classList.remove('validator__input--valid');
        description.classList.add('validator__description--error');
        description.classList.remove('validator__description--valid');
        return true;
      },
      password(field) {
        const selector = field.classList.contains('validator__password');

        if (!selector) return false;

        const description = field.parentElement.querySelector('.validator__description');

        field.value.replace(/\s/g, '');
        if (field.value.length >= 6 && field.value.length <= 225) {
          field.classList.add('validator__input--valid');
          description.classList.remove('validator__description--error');
          description.classList.add('validator__description--valid');
          return false;
        }
        field.classList.remove('validator__input--valid');
        description.classList.add('validator__description--error');
        description.classList.remove('validator__description--valid');
        return true;
      },
      passwordMatch(field) {
        const selector = field.getAttribute('data-bouncer-match');

        if (!selector) return false;

        field.value = field.value.replace(/\s/g, '');
        const otherField = field.form.querySelector(selector);
        if (!otherField) return false;
        return otherField.value !== field.value;
      },
    },
    messages: {
      missingValue: {
        default: 'Заполните поле',
      },
      patternMismatch: {
        default: 'Значение поля не удовлетворяет требованиям!',
        email: 'Заполните поле',
      },
      wrongLength: {
        over: 'wrongLength over',
        under: 'wrongLength under',
      },
      outOfRange: {
        over: 'outOfRange over',
        under: 'outOfRange under',
      },
      file: 'Необходим файл!',
      text: 'Неправильно!',
      textarea: 'Неправильно!',
      number: 'Допускаются только цифры!',
      ruPhone: 'Заполните поле',
      intPhone: 'Выбери и введи междонародный телефон!',
      password: 'Введи пароль!',
      passwordMatch: 'Значения полей не совпадают!',
    },
  });

  forma.addEventListener('reset', () => {
    validator.destroy();
    validator = validateForm(form);

    forma.querySelectorAll('.validator__description').forEach((description) => {
      description.classList.remove('validator__description--error');
      description.classList.remove('validator__description--valid');
    });

    forma.querySelectorAll('.validator__input--valid').forEach((input) => {
      input.classList.remove('validator__input--valid');
    });

    forma.querySelectorAll('.validator__input--error').forEach((input) => {
      input.classList.remove('validator__input--error');
    });
  }, { once: true });

  return validator;
};

const maskNumber = (form, input, maxNumber) => {
  const numberMask = new Inputmask(`9{0,${maxNumber}}`, {
    autoUnmask: true,
  });

  const inputsContainer = document.querySelector(`${form}`);
  const inputs = inputsContainer.querySelectorAll(`${input}`);

  inputs.forEach((field) => {
    numberMask.mask(field);
  });
};

const maskPhone = (form, input) => {
  const phoneMask = new Inputmask('+7 [(999) 999-99-99]', {
    autoUnmask: true,
    showMaskOnHover: false,
  });

  const phonesContainer = document.querySelector(`${form}`);
  const inputs = phonesContainer.querySelectorAll(`${input}`);

  inputs.forEach((phone) => {
    phoneMask.mask(phone);

    phone.addEventListener('paste', (evt) => {
      evt.preventDefault();
      const initialValue = (evt.clipboardData || window.clipboardData).getData('text');
      let serializedValue = initialValue.replace(/[^-0-9]/gim, '');

      if (Number(serializedValue.charAt(0)) === 7) {
        serializedValue = serializedValue.slice(1);
      } if (Number(serializedValue.charAt(0)) === 8) {
        serializedValue = serializedValue.slice(1);
      }
      phone.value = Number(serializedValue);
    });
  });
};

const maskInternationalPhone = (form) => {
  const hashContainer = document.querySelector(`${form}`);
  const countryPhone = hashContainer.querySelector('.validator__country-phone');
  const firstPhoneMask = hashContainer.querySelector('.validator__country-mask').getAttribute('data-mask');

  countryPhone.setAttribute('data-mask', firstPhoneMask.replace(/[^9]/g, ''));

  let phoneMask = new Inputmask(firstPhoneMask, {
    autoUnmask: true,
  });

  phoneMask.mask(countryPhone);

  const options = [];

  const optionsData = hashContainer.querySelectorAll('.validator__country-mask');

  optionsData.forEach((option, index) => {
    options.push({
      value: option.getAttribute('data-value'),
      label: option.getAttribute('data-country'),
      id: index + 1,
      customProperties: {
        mask: option.getAttribute('data-mask'),
        flag: option.getAttribute('data-flag'),
      },
    });
  });

  const choicesSelect = hashContainer.querySelector('.validator__country-select');

  const choicesNolint = new Choices(choicesSelect, {
    searchEnabled: false,
    itemSelectText: '',
    shouldSort: false,
    choices: options,
    classNames: {
      containerOuter: 'choices validator__countries',
    },
    callbackOnCreateTemplates(template) {
      return {
        item(classNames, data) {
          return template(`
            <div class="${classNames.item} ${data.highlighted ? classNames.highlightedState : classNames.itemSelectable} 
            ${data.placeholder ? classNames.placeholder : ''}" 
            data-item data-id="${data.id}" data-value="${data.value}" ${data.active ? 'aria-selected="true"' : ''} 
            ${data.disabled ? 'aria-disabled="true"' : ''}> 
            <p class='choices__flag' style='background-image: url(${options[(data.choiceId - 1)].customProperties.flag})'></p>
            ${data.label}
            </div>
          `);
        },
        choice(classNames, data) {
          return template(`
            <div class="${classNames.item} ${classNames.itemChoice} 
            ${data.disabled ? classNames.itemDisabled : classNames.itemSelectable}"
            data-select-text="${this.config.itemSelectText}" data-choice 
            ${data.disabled ? 'data-choice-disabled aria-disabled="true"' : 'data-choice-selectable'} 
            data-id="${data.id}" data-value="${data.value}" 
            ${data.groupId > 0 ? 'role="treeitem"' : 'role="option"'}>
            <p class='choices__flag' style='background-image: url(${options[(data.id - 1)].customProperties.flag})'></p>
            ${data.label}
            </div>
          `);
        },
      };
    },
  });

  choicesSelect.addEventListener('choice', (evt) => {
    countryPhone.setAttribute('data-mask', evt.detail.choice.customProperties.mask.replace(/[^9]/g, ''));
    countryPhone.inputmask.remove();
    countryPhone.value = '';
    countryPhone.focus();
    countryPhone.blur();
    phoneMask = new Inputmask(evt.detail.choice.customProperties.mask, {
      autoUnmask: true,
    });
    phoneMask.mask(countryPhone);
  });
};

const initPasswordEye = (form) => {
  const eyeContainer = document.querySelector(`${form}`);
  const eyes = eyeContainer.querySelectorAll('.validator__eye');
  const passwords = eyeContainer.querySelectorAll('.validator__password');

  eyes.forEach((eye, index) => {
    eye.addEventListener('click', () => {
      eye.classList.toggle('validator__eye--open');
      if (passwords[index].type === 'password') {
        passwords[index].type = 'text';
      } else {
        passwords[index].type = 'password';
      }
    });
  });
};

const initAgreeCheckbox = (form) => {
  const checkboxContainer = document.querySelector(`${form}`);
  const checkboxLabel = checkboxContainer.querySelector('.validator__legal');
  const checkbox = checkboxContainer.querySelector('.validator__agree');
  const submitButton = checkboxContainer.querySelector('button[type="submit"]');

  checkboxLabel.addEventListener('click', () => {
    const isExeeded = checkboxContainer.querySelector('.validator__size-warning--exeeded');

    if (isExeeded) {
      submitButton.classList.add('validator__submit--disabled');
      submitButton.disabled = true;

      if (checkbox.checked === true) {
        checkbox.checked = false;
      } else {
        checkbox.checked = true;
      }
    }
    checkbox.onchange = () => {
      if (checkbox.checked) {
        submitButton.classList.remove('validator__submit--disabled');
        submitButton.disabled = false;
        checkbox.setAttribute('checked', true);
      } else {
        submitButton.classList.add('validator__submit--disabled');
        submitButton.disabled = true;
        checkbox.setAttribute('checked', false);
      }
    };
  });
};

const initFileLoadInput = (form, template) => {
  const filesForm = document.querySelector(`${form}`);
  const filesContainer = filesForm.querySelector('.validator__file-container');
  const loadInput = filesContainer.querySelector('.validator__file-input');
  const sizeWarning = filesContainer.querySelector('.validator__size-warning');
  const loadedFilesContainer = filesForm.querySelector('.validator__loaded-files');
  const cleaner = filesForm.querySelector('.validator__cleaner');
  const submitButton = filesForm.querySelector('button[type="submit"]');
  cleaner.style.display = 'none';

  filesForm.addEventListener('reset', () => {
    filesContainer.innerHTML = '';
    filesContainer.innerHTML = template;
    loadedFilesContainer.innerHTML = '';
    initFileLoadInput(`${form}`, template);
    document.querySelectorAll('.recall__label--focused').forEach((label) => {
      label.classList.remove('recall__label--focused');
    });
  }, { once: true });

  cleaner.addEventListener('click', () => {
    filesContainer.innerHTML = '';
    filesContainer.innerHTML = template;
    loadedFilesContainer.innerHTML = '';
    initFileLoadInput(`${form}`, template);
    submitButton.classList.remove('validator__submit--disabled');
    submitButton.disabled = false;
  });

  loadInput.addEventListener('change', () => {
    const files = Object.values(loadInput.files);

    loadedFilesContainer.innerHTML = '';

    let totalSize = 0;

    files.forEach((file) => {
      totalSize += file.size;
    });

    if (totalSize > 0) {
      cleaner.style.display = 'grid';
    } else {
      cleaner.style.display = 'none';
    }

    if (totalSize < 10485760 && files.length <= 3) {
      sizeWarning.classList.remove('validator__size-warning--exeeded');
      sizeWarning.textContent = 'Не более 3-х файлов в формате jpeg, gif, png, pdf, doc, docx. Размер не более 10 MB.';

      files.forEach((file) => {
        let str = file.size;
        str = str.toString();
        str = Math.ceil(str / 1024);
        const fileTemplate = `
          <div class="validator__file">
            <p class="validator__file-name">${file.name}</p>
            <p class='validator__size'>${str}&nbsp;КБ</p>
          </div>
          `;

        loadedFilesContainer.insertAdjacentHTML('beforeend', fileTemplate);
      });

      submitButton.classList.remove('validator__submit--disabled');
      submitButton.disabled = false;
    } else if (totalSize > 10241440) {
      submitButton.classList.add('validator__submit--disabled');
      submitButton.disabled = true;

      sizeWarning.classList.add('validator__size-warning--exeeded');
      sizeWarning.textContent = 'Размер файла не должен превышать 10 МБ!';
    } else if (files.length > 3) {
      submitButton.classList.add('validator__submit--disabled');
      submitButton.disabled = true;

      sizeWarning.classList.add('validator__size-warning--exeeded');
      sizeWarning.textContent = 'Превышен лимит кол-ва файлов!';
    }
  });
};

const initNeedLoadFile = (form, template) => {
  initFileLoadInput(form, template);
};

const focusFirstInput = (form) => {
  const formContainer = document.querySelector(`${form}`);
  const input = formContainer.querySelector('input');
  input.focus();
};

export {
  validateForm, maskNumber, maskPhone, maskInternationalPhone,
  initPasswordEye, initAgreeCheckbox, initFileLoadInput, focusFirstInput,
  initNeedLoadFile,
};
