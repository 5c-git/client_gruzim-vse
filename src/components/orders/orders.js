import './orders.scss';
import Swiper, { Navigation, Pagination } from 'swiper';

Swiper.use([Navigation, Pagination]);

const ordersSlider = document.querySelector('.orders__slider');
if (ordersSlider) {
  const documentsSliderNolint = new Swiper(ordersSlider, {
    // Optional parameters
    direction: 'horizontal',
    // loop: true,
    slidesPerView: 3,
    spaceBetween: 30,

    // If we need pagination
    pagination: {
      el: '.orders__pagination',
      type: 'bullets',
      // bulletClass: 'orders__bullet',
      // bulletActiveClass: 'orders__bullet--active',
    },

    // Navigation arrows
    navigation: {
      nextEl: '.orders__arrow--next',
      prevEl: '.orders__arrow--prev',
      disabledClass: 'swiper-button-disabled',
    },

    // Responsive breakpoints
    breakpoints: {
      320: {
        slidesPerView: 1,
      },
      660: {
        slidesPerView: 2,
      },
      991: {
        slidesPerView: 2,
      },
      1142: {
        slidesPerView: 3,
      },
    },
  });
}
