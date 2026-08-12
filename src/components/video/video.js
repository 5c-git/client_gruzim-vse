import './video.scss';

const videoContent = document.querySelector('.video');

if (videoContent) {
  const tag = document.createElement('script');
  tag.src = 'https://www.youtube.com/iframe_api';
  const firstScriptTag = document.querySelector('script');
  firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
}

const generateURL = (id) => {
  const query = '?rel=0&showinfo=0&autoplay=1&enablejsapi=1'; // Обязательно дописываем &enablejsapi=1 для работы с youtube API.

  return `https://www.youtube.com/embed/${id}${query}`;
};

const createIframe = (id) => {
  const iframe = document.createElement('iframe');

  iframe.setAttribute('allowfullscreen', '');
  iframe.setAttribute('allow', 'autoplay');
  iframe.setAttribute('src', generateURL(id));
  iframe.classList.add('video__media');
  iframe.id = 'youtube';

  return iframe;
};

const parseMediaURL = (media) => {
  const regexp = /https:\/\/i\.ytimg\.com\/vi\/([a-zA-Z0-9_-]+)\/maxresdefault\.jpg/i;
  const url = media.src;
  const match = url.match(regexp);

  return match[1];
};

let player;
const youtubePauseInit = () => {
  const info = document.querySelector('.treatise__video-info');
  if (info) {
    const onPlayerReady = () => {
      const durationTime = Number(player.getDuration());
      let currentTime = Number(player.getCurrentTime());
      let leftTime = durationTime - currentTime;
      // const durationTimeContainer = info.querySelector('.treatise__time-duration');
      // if (durationTimeContainer) {
      //   durationTimeContainer.style.display = 'block';
      //   const durationTimeInFormat = [(`00${Math.floor(durationTime / 3600)}`).slice(-2), (`00${Math.floor(durationTime % 3600 / 60)}`).slice(-2), (`00${Math.floor(durationTime % 60)}`).slice(-2)].join(':'); // Общая длительность в формате HH:MM:SS
      //   durationTimeContainer.textContent = durationTimeInFormat;
      // }
      // const currentTimeContainer = info.querySelector('.treatise__time-current');
      // if (currentTimeContainer) {
      //   currentTimeContainer.style.display = 'block';
      //   setInterval(() => {
      //     currentTime = Number(player.getCurrentTime());
      //     const currentTimeInFormat = [(`00${Math.floor(currentTime / 3600)}`).slice(-2), (`00${Math.floor(currentTime % 3600 / 60)}`).slice(-2), (`00${Math.floor(currentTime % 60)}`).slice(-2)].join(':'); // Текущее время в формате HH:MM:SS
      //     currentTimeContainer.textContent = currentTimeInFormat;
      //   }, 1000);
      // }
      const leftTimeContainer = info.querySelector('.treatise__time-left');
      if (leftTimeContainer) {
        leftTimeContainer.style.display = 'block';
        setInterval(() => {
          currentTime = Number(player.getCurrentTime());
          leftTime = durationTime - currentTime;
          const leftTimeInFormat = [(`00${Math.floor(leftTime / 3600)}`).slice(-2), (`00${Math.floor(leftTime % 3600 / 60)}`).slice(-2), (`00${Math.floor(leftTime % 60)}`).slice(-2)].join(':'); // Оставшееся время в формате HH:MM:SS
          leftTimeContainer.textContent = leftTimeInFormat;
        }, 1000);
      }
    };

    const onPlayerStateChange = (event) => {
      if (event.data == YT.PlayerState.ENDED) {
        const treatise = document.querySelector('.treatise');
        if (treatise) {
          treatise.querySelector('.treatise__finish').removeAttribute('disabled');
        }
      }
    }

    const onYouTubePlayerAPIReady = () => {
      player = new YT.Player('youtube', {
        events: {
          onReady: onPlayerReady,
          onStateChange: onPlayerStateChange,
        },
      });
    };

    onYouTubePlayerAPIReady();
  }
};

const setupVideo = (video) => {
  const link = video.querySelector('.video__link');
  const media = video.querySelector('.video__media');
  const button = video.querySelector('.video__button');
  const id = parseMediaURL(media);

  video.addEventListener('click', () => {
    const iframe = createIframe(id);

    link.remove();
    button.remove();
    video.appendChild(iframe);
    setTimeout(youtubePauseInit, 500); // Вызываем функцию для работы с youtube API, используем setTimeout чтобы дать данным загрузиться.
  });

  link.removeAttribute('href');
  video.classList.add('video--enabled');
};

const findVideos = () => {
  document.querySelectorAll('.video__wrapper').forEach((el) => {
    setupVideo(el);
  });
};

findVideos();

export default findVideos;
