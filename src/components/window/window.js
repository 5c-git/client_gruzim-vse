import {
  validateForm, maskNumber, maskPhone, maskInternationalPhone,
  initPasswordEye, initAgreeCheckbox, initFileLoadInput, focusFirstInput,
} from '../validator/validator';
import { getFormMessage, setTextareaAutoHeight } from '../form/form';
import { summonPopUp, removePopUp } from '../popUp/popUp';
import findVideos from '../video/video';
import { summonAlert, removeAlert } from '../alert/alert';
import getFocusOnInput from '../recall/recall';

window.Corners5ProjectLayout = {
  getFormMessage,
  setTextareaAutoHeight,
  summonPopUp,
  removePopUp,
  findVideos,
  summonAlert,
  removeAlert,
  getFocusOnInput,
  validation: {
    validateForm,
    maskNumber,
    maskPhone,
    maskInternationalPhone,
    initPasswordEye,
    initAgreeCheckbox,
    initFileLoadInput,
    focusFirstInput,
  },
};
