/* Header: alterna entre o cabeçalho transparente (sobre o hero) e o branco fixo. */
(function (Portal) {
  Portal.initHeader = function () {
    const header = document.querySelector('[data-header]');
    const hero = document.querySelector('[data-hero]');
    if (!header || !hero) return;

    const update = () => {
      const limit = hero.offsetHeight - header.offsetHeight;
      header.classList.toggle('is-fixed', window.scrollY >= limit);
    };

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();

    // Destaca "Mapa do Site" quando o rodapé está visível.
    const sitemapLink = header.querySelector('a[href="#sitemap"]');
    const sitemap = document.getElementById('sitemap');
    if (sitemapLink && sitemap && 'IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        sitemapLink.classList.toggle('is-current', entry.isIntersecting);
      }, { rootMargin: '0px 0px -30% 0px' }).observe(sitemap);
    }
  };
})((window.Portal = window.Portal || {}));
