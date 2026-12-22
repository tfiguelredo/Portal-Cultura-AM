/*
 * Submenus do menu lateral e do cabeçalho.
 * Abrir com mouse ou teclado é CSS (:hover e :focus-within). Este script cuida de:
 * - fechar com Esc;
 * - em telas de toque, abrir no primeiro toque e navegar no segundo;
 * - impedir que links "#" levem a página ao topo.
 */
(function (Portal) {
  Portal.initSubmenus = function () {
    document.querySelectorAll('[data-submenu]').forEach((item) => {
      const link = item.querySelector(':scope > a');
      let openedByTouch = false;
      let wasFocused = false;

      const restore = () => item.classList.remove('is-dismissed');
      item.addEventListener('mouseleave', restore);
      item.addEventListener('focusout', (event) => {
        if (!item.contains(event.relatedTarget)) restore();
      });

      item.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') return;
        event.stopPropagation();
        link.focus();
        item.classList.add('is-dismissed');
      });

      link.addEventListener('pointerdown', (event) => {
        wasFocused = item.contains(document.activeElement);
        openedByTouch = event.pointerType === 'touch' && !wasFocused;
      });

      link.addEventListener('click', (event) => {
        if (openedByTouch || link.getAttribute('href') === '#') {
          event.preventDefault();
          link.focus();
        }
        openedByTouch = false;
      });
    });
  };
})((window.Portal = window.Portal || {}));
