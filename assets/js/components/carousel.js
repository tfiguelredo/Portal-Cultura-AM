/*
 * Carrossel em laço contínuo: setas, arraste e avanço automático.
 * A quantidade de banners visíveis vem do CSS (--per-view).
 */
(function (Portal) {
  const SWIPE_DISTANCE = 40;

  function createCarousel(root) {
    const viewport = root.querySelector('[data-carousel-viewport]');
    const track = root.querySelector('[data-carousel-track]');
    const slides = [...track.children];
    const total = slides.length;
    if (total < 2) return;

    // Cópias antes e depois dos originais permitem o laço sem saltos.
    const copy = (slide) => {
      const clone = slide.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.inert = true;
      return clone;
    };
    track.prepend(...slides.map(copy));
    track.append(...slides.map(copy));

    let index = total;
    let moving = false;
    let timer = null;

    const place = (animate) => {
      // Medida fracionária: offsetLeft arredonda e desalinharia os banners
      const step = slides[1].getBoundingClientRect().left - slides[0].getBoundingClientRect().left;
      track.style.transition = animate ? '' : 'none';
      track.style.transform = `translateX(${-index * step}px)`;
      if (!animate) track.getBoundingClientRect(); // aplica a posição sem animar
      const perView = Number(getComputedStyle(root).getPropertyValue('--per-view')) || 1;
      [...track.children].forEach((slide, i) => {
        slide.inert = i < index || i >= index + perView;
        slide.toggleAttribute('aria-hidden', false);
        if (slide.inert) slide.setAttribute('aria-hidden', 'true');
      });
    };

    const settle = () => {
      if (!moving) return;
      moving = false;
      if (index >= total * 2) index -= total;
      else if (index < total) index += total;
      else return;
      place(false);
    };

    const move = (direction) => {
      if (moving) return;
      moving = true;
      index += direction;
      place(true);
      setTimeout(settle, 550); // garantia caso transitionend não dispare
    };

    const stop = () => { clearInterval(timer); timer = null; };
    const start = () => {
      stop();
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (root.matches(':hover') || root.matches(':focus-within')) return;
      timer = setInterval(() => { if (!document.hidden) move(1); }, Number(root.dataset.interval) || 5000);
    };

    root.querySelector('[data-carousel-prev]').addEventListener('click', () => move(-1));
    root.querySelector('[data-carousel-next]').addEventListener('click', () => move(1));

    root.addEventListener('mouseenter', stop);
    root.addEventListener('mouseleave', start);
    root.addEventListener('focusin', stop);
    root.addEventListener('focusout', () => setTimeout(start));

    // Arraste com toque ou mouse
    let startX = null;
    let dragged = false;
    viewport.addEventListener('pointerdown', (event) => { startX = event.clientX; dragged = false; });
    window.addEventListener('pointerup', (event) => {
      if (startX === null) return;
      const distance = event.clientX - startX;
      startX = null;
      if (Math.abs(distance) < SWIPE_DISTANCE) return;
      dragged = true;
      move(distance < 0 ? 1 : -1);
    });
    window.addEventListener('pointercancel', () => { startX = null; });
    viewport.addEventListener('click', (event) => { if (dragged) event.preventDefault(); dragged = false; }, true);
    viewport.addEventListener('dragstart', (event) => event.preventDefault());

    window.addEventListener('resize', () => place(false));
    place(false);
    start();
  }

  Portal.initCarousels = function () {
    document.querySelectorAll('[data-carousel]').forEach(createCarousel);
  };
})((window.Portal = window.Portal || {}));
