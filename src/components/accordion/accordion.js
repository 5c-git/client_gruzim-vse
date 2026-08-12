import './accordion.scss';

const accordions = document.querySelectorAll('.accordion');
if (accordions) {
  accordions.forEach((accordion) => {
    const button = accordion.querySelector('.accordion__title');
    button.addEventListener('click', () => {
      // Проверяем открыт ли блок, по которому кликнули.
      if (button.parentElement.classList.contains('accordion--active')) {
        button.parentElement.classList.remove('accordion--active');
        button.nextElementSibling.style.maxHeight = '';
      } else {
        // Находим все открытые блоки чтобы скрыть их.
        document.querySelectorAll('.accordion--active').forEach((item) => {
          const activeAccordion = item;
          activeAccordion.classList.remove('accordion--active');
          activeAccordion.querySelector('.accordion__inner').style.maxHeight = '';
        });

        button.parentElement.classList.add('accordion--active');
        button.nextElementSibling.style.maxHeight = `${button.nextElementSibling.firstElementChild.offsetHeight}px`;
      }
    });
  });
}
