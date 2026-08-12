import './how.scss';
import Swiper, { Navigation, Pagination, EffectFade } from 'swiper';

Swiper.use([Navigation, Pagination, EffectFade]);
const promoSlider = document.querySelector('.how');
if (promoSlider) {
  let howSliderNolint;
  if (window.innerWidth < 992) {
    howSliderNolint = new Swiper('.how__slider', {
      // Optional parameters
      direction: 'horizontal',
      loop: false,
      slidesPerView: 1,
      spaceBetween: 0,
      on: {
        destroy: () => {
          console.log('slider destroy');
        },
        init: () => {
          console.log('slider init');
        },
      },

      // Responsive breakpoints
      breakpoints: {
        320: {
          slidesPerView: 1,
        },
        560: {
          slidesPerView: 2,
        },
        800: {
          slidesPerView: 3,
        }
      },
    });
  }

  window.addEventListener('resize', () => {
    if (window.innerWidth < 992 && !howSliderNolint) {
      howSliderNolint = new Swiper('.how__slider', {
        // Optional parameters
        direction: 'horizontal',
        loop: false,
        slidesPerView: 1,
        spaceBetween: 0,
        on: {
          destroy: () => {
            console.log('slider destroy');
          },
          init: () => {
            console.log('slider init');
          },
        },

        // Responsive breakpoints
        breakpoints: {
          320: {
            slidesPerView: 1,
          },
          560: {
            slidesPerView: 2,
          },
          800: {
            slidesPerView: 3,
          },
        },
      });
    } else if (window.innerWidth > 991) {
      if (howSliderNolint) {
        howSliderNolint.forEach((s) => {
          s.destroy();
        });
        howSliderNolint = undefined;
      }
    }
  });

  const buttons = promoSlider.querySelectorAll('.how__title-button');
  const wrappers = promoSlider.querySelectorAll('.how__wrapper');
  buttons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      if (!btn.classList.contains('how__title-button--active')) {
        promoSlider.querySelectorAll('.how__title-button--active').forEach((active) => {
          active.classList.remove('how__title-button--active');
        });
        promoSlider.querySelectorAll('.how__wrapper--active').forEach((active) => {
          active.classList.remove('how__wrapper--active');
        });
        btn.classList.add('how__title-button--active');
        wrappers[index].classList.add('how__wrapper--active');
        if (howSliderNolint) {
          howSliderNolint.forEach((slider) => {
            slider.update();
          });
        }
      }
    });
  });
}
