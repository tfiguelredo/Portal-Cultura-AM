/* Aviso de cookies: aparece até a pessoa aceitar; a escolha fica no navegador. */
(function (Portal) {
  const STORAGE_KEY = 'portal-cultura:aviso-cookies';

  const read = () => { try { return localStorage.getItem(STORAGE_KEY); } catch { return null; } };
  const save = () => { try { localStorage.setItem(STORAGE_KEY, 'aceito'); } catch { /* armazenamento bloqueado */ } };

  Portal.initCookieNotice = function () {
    const notice = document.querySelector('[data-cookie-notice]');
    if (!notice || read()) return;

    notice.hidden = false;
    notice.querySelector('[data-cookie-accept]').addEventListener('click', () => {
      save();
      notice.hidden = true;
    });
  };
})((window.Portal = window.Portal || {}));
