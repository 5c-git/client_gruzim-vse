import './reviews.scss';
import Swiper, { Navigation, Pagination } from 'swiper';

Swiper.use([Navigation, Pagination]);

const reviewsSlider = document.querySelector('.reviews__slider');
if (reviewsSlider) {
  const documentsSliderNolint = new Swiper(reviewsSlider, {
    // Optional parameters
    direction: 'horizontal',
    // loop: true,
    slidesPerView: 3,
    spaceBetween: 30,

    // If we need pagination
    pagination: {
      el: '.reviews__pagination',
      type: 'bullets',
      // bulletClass: 'reviews__bullet',
      // bulletActiveClass: 'reviews__bullet--active',
    },

    // Navigation arrows
    navigation: {
      nextEl: '.reviews__arrow--next',
      prevEl: '.reviews__arrow--prev',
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
