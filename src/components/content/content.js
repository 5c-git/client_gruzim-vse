import './content.scss';

const body = document.querySelector('body');
const contentNav = document.querySelector('.content__nav');
if (contentNav) {
  const contentNavToggle = contentNav.querySelector('.content__nav-toggle');
  contentNavToggle.addEventListener('click', () => {
    if (contentNav.classList.contains('content__nav--active')) {
      contentNav.classList.remove('content__nav--active');
      body.classList.remove('static');
    } else {
      contentNav.classList.add('content__nav--active');
      body.classList.add('static');
    }
  });
}
