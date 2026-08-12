import './discount.scss';

const discount = document.querySelector('.discount');
if (discount) {
  const button = discount.querySelector('.discount__button');
  const ticket = discount.querySelector('.discount__content');

  document.addEventListener('click', (evt) => {
    if (evt.target !== ticket
      && ticket.classList.contains('discount__content--active')
      && evt.target !== button) {
      ticket.classList.remove('discount__content--active');
    }
  });

  button.addEventListener('click', () => {
    if (window.innerWidth < 992) {
      ticket.classList.toggle('discount__content--active');
    }
  });
}
