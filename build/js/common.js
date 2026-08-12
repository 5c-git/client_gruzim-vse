// Куки уже вшиты в bundle.js

// Логика для форм на странице.
const talk = document.querySelector('#talk-1');
const order = document.querySelector('#order-1');
const resume = document.querySelector('#resume-1');
const checkout = document.querySelector('#checkout-1');
const fileTemplate = `
<label class="validator__file-label recall__file-label" for="documents-99">
  <svg width="11" height="22" viewBox="0 0 11 22" fill="none" xmlns="http://www.w3.org/2000/svg">
    <use href="#icon-attach"></use>
  </svg>
  <span>Прикрепить файл</span>
</label>
<p class="validator__size-warning recall__size-warning">Не&nbsp;более 3-х файлов в&nbsp;формате jpeg, gif, png, pdf, doc, docx. Размер не&nbsp;более 10&nbsp;MB.</p>
<input class="validator__file-input" type="file" name="documents" id="documents-99" accept=".jpg, .jpeg, .gif, .png, .pdf, .doc, .docx" multiple="">
`;

window.addEventListener('load', () => {
  window.Corners5ProjectLayout.getFocusOnInput('.recall');

  if (talk) {
    window.Corners5ProjectLayout.validation.validateForm(`#${talk.id}`);
    window.Corners5ProjectLayout.validation.initFileLoadInput(`#${talk.id}`, fileTemplate);
    window.Corners5ProjectLayout.validation.maskPhone(`#${talk.id}`, '.recall__input--phone');

    const form = document.querySelector(`#${talk.id}`);
    form.addEventListener('bouncerFormValid', () => {
      window.Corners5ProjectLayout.summonAlert('#alert--offer');
      form.reset();
    });
  }

  if (resume) {
    window.Corners5ProjectLayout.validation.validateForm(`#${resume.id}`);
    window.Corners5ProjectLayout.validation.initFileLoadInput(`#${resume.id}`, fileTemplate);
    window.Corners5ProjectLayout.validation.maskPhone(`#${resume.id}`, '.recall__input--phone');

    const form = document.querySelector(`#${resume.id}`);
    form.addEventListener('bouncerFormValid', () => {
      window.Corners5ProjectLayout.summonAlert('#alert--resume');
      form.reset();
    });
  }

  if (order) {
    window.Corners5ProjectLayout.validation.validateForm(`#${order.id}`);
    window.Corners5ProjectLayout.validation.maskPhone(`#${order.id}`, '.recall__input--phone');

    const form = document.querySelector(`#${order.id}`);
    form.addEventListener('bouncerFormValid', () => {
      window.Corners5ProjectLayout.summonAlert('#alert--offer');
      form.reset();
    });
  }

  if (checkout) {
    window.Corners5ProjectLayout.validation.validateForm(`#${checkout.id}`);
    window.Corners5ProjectLayout.validation.initFileLoadInput(`#${checkout.id}`, fileTemplate);
    window.Corners5ProjectLayout.validation.maskPhone(`#${checkout.id}`, '.recall__input--phone');

    const form = document.querySelector(`#${checkout.id}`);
    form.addEventListener('bouncerFormValid', () => {
      window.Corners5ProjectLayout.summonAlert('#alert--offer');
      form.reset();
    });
  }
});


// Логика для модальных окон, вызываемых по клику.
document.querySelectorAll('.js-order').forEach((btn) => {
  btn.addEventListener('click', () => {
    window.Corners5ProjectLayout.summonPopUp('#modal--order', true);
    const validatedForm = window.Corners5ProjectLayout.validation.validateForm('#order-2');
    window.Corners5ProjectLayout.validation.maskPhone('#order-2', '.recall__input--phone');
    window.Corners5ProjectLayout.getFocusOnInput('#order-2');

    const form = document.querySelector('#order-2');
    form.addEventListener('bouncerFormValid', () => {
      validatedForm.destroy();
      window.Corners5ProjectLayout.removePopUp('.modal--order', true);
      window.Corners5ProjectLayout.summonAlert('#alert--offer');
    });
  });
});

document.querySelectorAll('.js-offer').forEach((btn) => {
  btn.addEventListener('click', () => {
    window.Corners5ProjectLayout.summonPopUp('#modal--offer', true);
    const validatedForm = window.Corners5ProjectLayout.validation.validateForm('#offer-2');
    window.Corners5ProjectLayout.getFocusOnInput('#offer-2');

    const form = document.querySelector('#offer-2');
    form.addEventListener('bouncerFormValid', () => {
      validatedForm.destroy();
      window.Corners5ProjectLayout.removePopUp('.modal--offer', true);
      window.Corners5ProjectLayout.summonAlert('#alert--offer');
    });
  });
});

document.querySelectorAll('.js-director').forEach((btn) => {
  btn.addEventListener('click', () => {
    window.Corners5ProjectLayout.summonPopUp('#modal--director', true);
    const validatedForm = window.Corners5ProjectLayout.validation.validateForm('#director-2');
    window.Corners5ProjectLayout.getFocusOnInput('#director-2');

    const form = document.querySelector('#director-2');
    form.addEventListener('bouncerFormValid', () => {
      validatedForm.destroy();
      window.Corners5ProjectLayout.removePopUp('.modal--director', true);
      window.Corners5ProjectLayout.summonAlert('#alert--offer');
    });
  });
});


// Инициализация яндекс карт по классу ".map".
const map = document.querySelectorAll('.map');

if (map) {
  const tag = document.createElement('script');
  tag.src = 'https://api-maps.yandex.ru/2.1/?load=package.full&lang=ru-RU';
  const firstScriptTag = document.querySelector('script');
  firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

  if (tag) {
    // Ждём пока скрипт полностью загрузится и только потом инициализируем карты
    tag.addEventListener('load', () => {
      map.forEach((el) => {
        const coorinateX = parseFloat(el.getAttribute('data-coordinatex'));
        const coorinateY = parseFloat(el.getAttribute('data-coordinatey'));
        const mapHint = el.getAttribute('data-text');
        const ymap = el.querySelector('.map__ymap');

        /* eslint-disable */

        ymaps.ready(() => {
          const myMap = new ymaps.Map(ymap, {
            center: [coorinateX, coorinateY],
            zoom: 17,
          }, {
            searchControlProvider: 'yandex#search',
          });

          const myPlacemark = new ymaps.Placemark(myMap.getCenter(), {
            hintContent: `${mapHint}`,
            balloonContent: `${mapHint}`,
          }, {
            // Опции.
            // Необходимо указать данный тип макета.
            iconLayout: 'default#image',
            // Своё изображение иконки метки.
            iconImageHref: './assets/images/map-pin-2.svg',
            // Размеры метки.
            iconImageSize: [36, 53],
            // Смещение левого верхнего угла иконки относительно
            // её "ножки" (точки привязки).
            iconImageOffset: [-18, -27],
          });

          myMap.geoObjects.add(myPlacemark);
        });
        /* eslint-enable */
      });
    });
  }
}


// Логика для считывания адресса ссылки
const copyButtonContainer = document.querySelectorAll('.copy');
copyButtonContainer.forEach((el) => {
  const copyMessage = el.querySelector('.copy__text');
  el.onclick = () => {
    const link = el.dataset.link;
    const textarea = document.createElement('textarea');
    textarea.value = link;
    el.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    textarea.remove();
    copyMessage.textContent = 'Скопировано';
    setTimeout(() => {
      copyMessage.textContent = 'Копировать';
    }, 2500);
  };
});
