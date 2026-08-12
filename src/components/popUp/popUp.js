import './popUp.scss';

const body = document.querySelector('body');
const activePopUps = [];

const summonPopUp = (template, fixer) => {
  const popUpName = template.slice(1);
  const templateContent = document.querySelector(`#${popUpName}`).content.cloneNode(true);
  const popup = templateContent.querySelector(`.${popUpName}`);
  const close = popup.querySelector('.popUp__close');

  activePopUps.push(popup);

  if (fixer === true) {
    body.classList.add('popUp__body-fixer');

    popup.querySelector('.popUp__overlay').addEventListener('click', () => {
      popup.remove();
      activePopUps.pop();
      body.classList.remove('popUp__body-fixer');
    });
  }

  if (close) {
    close.addEventListener('click', () => {
      popup.remove();
      activePopUps.pop();
      if (fixer === true) {
        body.classList.remove('popUp__body-fixer');
      }
    });
  }

  body.append(templateContent);
};

const removePopUp = (template, fixer) => {
  const templateContent = document.querySelector(`${template}`);

  if (fixer === true) {
    body.classList.remove('popUp__body-fixer');
  }

  templateContent.remove();
};

document.addEventListener('keydown', (evt) => {
  if (evt.code === 'Escape') {
    const lastActivePopUp = activePopUps.pop();
    if (lastActivePopUp !== undefined) {
      lastActivePopUp.remove();
      body.classList.remove('popUp__body-fixer');
    }
  }
});

export { summonPopUp, removePopUp };
