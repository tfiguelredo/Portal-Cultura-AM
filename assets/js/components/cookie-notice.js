(function (Portal) {
  const STORAGE_KEY = 'portal-cultura:aviso-cookies';

  const read = () => { try { return localStorage.getItem(STORAGE_KEY); } catch { return null; } };
  const save = () => { try { localStorage.setItem(STORAGE_KEY, 'aceito'); } catch {} };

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
