// SvgSprite compiler
function requireAll(r) { r.keys().forEach(r); }
requireAll(require.context('./assets/icons/', true, /\.svg$/));
// UTILS
import './utils/utils.js'

// LIBS SCSS
import 'aos/src/sass/aos.scss'
import 'choices.js/src/styles/choices.scss'
import 'flatpickr/dist/themes/light.css'
import 'swiper/swiper.scss'
// import 'tippy.js/dist/tippy.scss';
// import 'tippy.js/animations/scale.scss';
//------------------------------------------------------------

// LIBS JS
import fslightbox from 'fslightbox';
//------------------------------------------------------------

//------------------------------------------------------------
// 100vh hack for mobile-browsers
// First we get the viewport height and we multiple it by 1% to get a value for a vh unit
let vh = window.innerHeight * 0.01;
// Then we set the value in the --vh custom property to the root of the document
document.documentElement.style.setProperty('--vh', `${vh}px`);
window.addEventListener('resize', () => {
  vh = window.innerHeight * 0.01;
  document.documentElement.style.setProperty('--vh', `${vh}px`);
});
// usage in css
// height: calc(var(--vh, 1vh) * 100);
// 100vh hack for mobile-browsers
//------------------------------------------------------------

// обязательный функционал для каждого проекта
// Core components
import './components/window/window.js'
import './components/form/form.js'
import './components/popUp/popUp.js'
import './components/cookie/cookie.js'
import './components/validator/validator.js'
import './components/widget/widget.js'
import './components/up/up.js'
import './components/button/button.js'
import './components/checkbox/checkbox.js'
// Core components

// наработанный полезный функционал(необязательный для каждого проекта)
//Functional components
import './components/video/video.js'
import './components/accordion/accordion.js'
import './components/swiper/swiper.js'
import './components/modal/modal.js'
//Functional components

//компоненты необходимые практически на каждом проекте
//Basic components
import './components/header/header.js'
import './components/footer/footer.js'
import './components/breadcrumbs/breadcrumbs.js'
import './components/title/title.js'
import './components/alert/alert.js'
import './components/alert-wrapper/alert-wrapper.js'
import './components/map/map.js'
//Basic components

//Project components
import './components/header-padding/header-padding.js'
import './components/social-link/social-link.js'
import './components/promo-main/promo-main.js'
import './components/post-title/post-title.js'
import './components/content/content.js'
import './components/how/how.js'
import './components/advantages/advantages.js'
import './components/statistics/statistics.js'
import './components/reviews/reviews.js'
import './components/recall/recall.js'
import './components/seo/seo.js'
import './components/article/article.js'
import './components/arrow/arrow.js'
import './components/questions/questions.js'
import './components/vacancies/vacancies.js'
import './components/error/error.js'
import './components/privacy/privacy.js'
import './components/contacts/contacts.js'
import './components/directions/directions.js'
import './components/copy/copy.js'
import './components/orders/orders.js'
import './components/discount/discount.js'
import './components/checkout/checkout.js'
import './components/flatpickr-calendar/flatpickr-calendar.js'

//Project cards
import './components/service-card/service-card.js'
import './components/transport-card/transport-card.js'
import './components/document-card/document-card.js'
import './components/how-card/how-card.js'
import './components/order-card/order-card.js'