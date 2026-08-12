import './header.scss';

const body = document.querySelector('body');
const header = document.querySelector('header');
if (header) {
  // Скрывает шапку при скроле вниз
  const hideHeaderOnMove = () => {
    let scrollPosition = 0;
    let hideChecker = 0;
    let showChecker = 0;
    window.addEventListener('scroll', () => {
      if (window.pageYOffset >= scrollPosition && window.pageYOffset >= header.offsetHeight) {
        showChecker = 0;
        hideChecker += (window.pageYOffset - scrollPosition);
        scrollPosition = window.pageYOffset;
      } else {
        showChecker += (scrollPosition - window.pageYOffset);
        hideChecker = 0;
        scrollPosition = window.pageYOffset;
      }

      if (showChecker >= 120) {
        header.classList.remove('header--hidden');
        hideChecker = 0;
      } else if (hideChecker >= 120) {
        header.classList.add('header--hidden');
      }
    });
  };

  hideHeaderOnMove();

  const burger = document.querySelector('.header__burger');
  // Закрывает все пункты меню
  const menuOff = () => {
    header.classList.remove('header--active');
    body.classList.remove('static');
    header.querySelectorAll('.header__sub-container--show').forEach((el) => {
      el.classList.remove('header__sub-container--show');
    });
  };

  burger.addEventListener('click', () => {
    if (header.classList.contains('header--active')) {
      menuOff();
    } else {
      header.classList.add('header--active');
      body.classList.add('static');
    }
  });

  header.querySelectorAll('.header__sub-arrow').forEach((btn) => {
    const buttonSubmenu = btn;
    const subListContainer = buttonSubmenu.nextElementSibling;
    buttonSubmenu.addEventListener('click', () => {
      subListContainer.classList.add('header__sub-container--show');
      subListContainer.querySelector('.header__sub-back').onclick = () => {
        subListContainer.classList.remove('header__sub-container--show');
      };
    });
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 991) {
      menuOff();
    }
  });
}
