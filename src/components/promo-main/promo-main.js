import './promo-main.scss';
import Swiper, { Autoplay, Navigation, Pagination } from 'swiper';

Swiper.use([Autoplay, Navigation, Pagination]);

const mainSlider = document.querySelector('.promo-main__slider');

if (mainSlider) {
  const newsSliderNolint = new Swiper(mainSlider, {
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    slidesPerView: 1,
    speed: 1000,
    navigation: {
      nextEl: '.promo-main__arrow--next',
      prevEl: '.promo-main__arrow--prev',
    },
    pagination: {
      el: '.promo-main__pagination',
      type: 'bullets',
      // bulletClass: 'promo-main__bullet',
      // bulletActiveClass: 'promo-main__bullet--active',
    },
  });
}
