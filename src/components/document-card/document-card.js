import './document-card.scss';

const inner = document.querySelectorAll('.document-card__inner');

window.addEventListener('load', () => {
  inner.forEach((el) => {
    const document = el.querySelector('img');
    const documentHeight = document.naturalHeight;
    const documentWidth = document.naturalWidth;
    if (documentWidth > documentHeight) {
      el.classList.add('document-card__inner--horizontal');
    } else {
      el.classList.remove('document-card__inner--horizontal');
    }
  });
});
