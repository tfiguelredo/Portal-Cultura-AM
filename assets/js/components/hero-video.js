/*
 * Vídeo de fundo do hero (YouTube, sem som e em repetição).
 * A imagem continua visível até o vídeo começar a tocar, e permanece como fundo
 * no celular, com "reduzir movimento" ativo ou se o YouTube não responder.
 */
(function (Portal) {
  const YOUTUBE_ORIGIN = 'https://www.youtube-nocookie.com';
  const PLAYING = 1;
  const REVEAL_DELAY = 3000; // tempo para o YouTube recolher o título do vídeo

  Portal.initHeroVideo = function () {
    const container = document.querySelector('[data-hero-video]');
    if (!container) return;

    const allowed =
      window.matchMedia('(min-width: 768px)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
      window.location.protocol.startsWith('http'); // o YouTube recusa páginas file://
    if (!allowed) return;

    const id = container.dataset.heroVideo;
    const params = new URLSearchParams({
      autoplay: 1, mute: 1, loop: 1, playlist: id, controls: 0,
      rel: 0, playsinline: 1, enablejsapi: 1, origin: window.location.origin,
    });

    const iframe = document.createElement('iframe');
    iframe.src = `${YOUTUBE_ORIGIN}/embed/${id}?${params}`;
    iframe.title = 'Vídeo de fundo do portal';
    iframe.allow = 'autoplay; encrypted-media';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.tabIndex = -1;

    iframe.addEventListener('load', () => {
      iframe.contentWindow.postMessage(JSON.stringify({ event: 'listening', id }), YOUTUBE_ORIGIN);
    });

    window.addEventListener('message', (event) => {
      if (event.origin !== YOUTUBE_ORIGIN || event.source !== iframe.contentWindow) return;
      let data;
      try { data = JSON.parse(event.data); } catch { return; }
      const state = data.event === 'onStateChange' ? data.info : data.info && data.info.playerState;
      if (state === PLAYING) setTimeout(() => container.classList.add('is-playing'), REVEAL_DELAY);
    });

    container.append(iframe);
  };
})((window.Portal = window.Portal || {}));
